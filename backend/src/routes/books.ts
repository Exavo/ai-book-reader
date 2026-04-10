import { Router } from 'express';
import multer from 'multer';
import { v4 as uuid } from 'uuid';
import { z } from 'zod';
import { env } from '../config/env.js';
import { AuthenticatedRequest, requireAuth } from '../middleware/auth.js';
import { createFileHash, inferFormat, validateUpload } from '../services/security.js';
import { db, progressKey } from '../services/storage.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.MAX_UPLOAD_SIZE_MB * 1024 * 1024 }
});

export const booksRouter = Router();

booksRouter.post('/upload', requireAuth, upload.single('bookFile'), (req: AuthenticatedRequest, res) => {
  if (!req.file || !req.userId) {
    return res.status(400).json({ error: 'bookFile is required' });
  }

  try {
    validateUpload(req.file);
    const book = {
      id: uuid(),
      ownerId: req.userId,
      title: req.body.title || req.file.originalname,
      author: req.body.author || undefined,
      format: inferFormat(req.file.originalname),
      sizeBytes: req.file.size,
      hash: createFileHash(req.file.buffer),
      uploadedAt: new Date().toISOString()
    };
    db.books.set(book.id, book);
    return res.status(201).json(book);
  } catch (error) {
    return res.status(400).json({ error: (error as Error).message });
  }
});

booksRouter.get('/', requireAuth, (req: AuthenticatedRequest, res) => {
  const rows = [...db.books.values()].filter((book) => book.ownerId === req.userId);
  return res.json(rows);
});

const updateProgressSchema = z.object({
  bookId: z.string().uuid(),
  percentage: z.number().min(0).max(100),
  positionLocator: z.string().min(1)
});

booksRouter.post('/progress', requireAuth, (req: AuthenticatedRequest, res) => {
  const parsed = updateProgressSchema.safeParse(req.body);
  if (!parsed.success || !req.userId) {
    return res.status(400).json({ error: parsed.success ? 'Invalid session' : parsed.error.flatten() });
  }

  const book = db.books.get(parsed.data.bookId);
  if (!book || book.ownerId !== req.userId) {
    return res.status(404).json({ error: 'Book not found' });
  }

  const record = {
    userId: req.userId,
    bookId: parsed.data.bookId,
    percentage: parsed.data.percentage,
    positionLocator: parsed.data.positionLocator,
    updatedAt: new Date().toISOString()
  };

  db.progress.set(progressKey(req.userId, parsed.data.bookId), record);
  return res.status(200).json(record);
});

import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { v4 as uuid } from 'uuid';
import { env } from '../config/env.js';
import { db } from '../services/storage.js';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(10),
  displayName: z.string().min(2).max(60)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export const authRouter = Router();

authRouter.post('/register', async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const email = parsed.data.email.toLowerCase();
  if (db.usersByEmail.has(email)) {
    return res.status(409).json({ error: 'Email already registered' });
  }

  const user = {
    id: uuid(),
    email,
    passwordHash: await bcrypt.hash(parsed.data.password, 12),
    displayName: parsed.data.displayName,
    createdAt: new Date().toISOString()
  };

  db.users.set(user.id, user);
  db.usersByEmail.set(email, user);

  return res.status(201).json({ id: user.id, email: user.email, displayName: user.displayName });
});

authRouter.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const existing = db.usersByEmail.get(parsed.data.email.toLowerCase());
  if (!existing) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const matches = await bcrypt.compare(parsed.data.password, existing.passwordHash);
  if (!matches) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ sub: existing.id }, env.JWT_SECRET, { expiresIn: '12h' });
  return res.json({
    token,
    user: { id: existing.id, email: existing.email, displayName: existing.displayName }
  });
});

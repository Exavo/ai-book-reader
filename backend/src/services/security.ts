import crypto from 'node:crypto';

const allowedMime = new Set([
  'application/epub+zip',
  'application/pdf',
  'text/plain',
  'application/x-mobipocket-ebook'
]);

const allowedExtensions = new Set(['.epub', '.pdf', '.txt', '.mobi']);

export function createFileHash(buffer: Buffer): string {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

export function inferFormat(filename: string): 'epub' | 'pdf' | 'txt' | 'mobi' {
  const ext = filename.slice(filename.lastIndexOf('.')).toLowerCase();
  if (!allowedExtensions.has(ext)) {
    throw new Error('Unsupported format');
  }
  return ext.replace('.', '') as 'epub' | 'pdf' | 'txt' | 'mobi';
}

export function validateUpload(file: Express.Multer.File): void {
  const ext = file.originalname.slice(file.originalname.lastIndexOf('.')).toLowerCase();
  if (!allowedExtensions.has(ext)) {
    throw new Error('Unsupported extension');
  }

  if (!allowedMime.has(file.mimetype) && file.mimetype !== 'application/octet-stream') {
    throw new Error('Unsupported mimetype');
  }

  const suspiciousMarkers = ['<script', 'eval(', 'javascript:'];
  const snippet = file.buffer.subarray(0, 2000).toString('utf8').toLowerCase();
  const matched = suspiciousMarkers.some((marker) => snippet.includes(marker));
  if (matched) {
    throw new Error('Potentially unsafe content detected');
  }
}

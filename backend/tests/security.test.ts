import { describe, expect, it } from 'vitest';
import { createFileHash, inferFormat } from '../src/services/security.js';

describe('security utils', () => {
  it('infers supported formats', () => {
    expect(inferFormat('book.epub')).toBe('epub');
    expect(inferFormat('report.PDF')).toBe('pdf');
  });

  it('creates deterministic hash', () => {
    const hash1 = createFileHash(Buffer.from('abc'));
    const hash2 = createFileHash(Buffer.from('abc'));
    expect(hash1).toHaveLength(64);
    expect(hash1).toBe(hash2);
  });
});

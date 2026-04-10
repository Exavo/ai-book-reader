import { Book, ReadingProgress, User } from '../types/models.js';

export const db = {
  users: new Map<string, User>(),
  usersByEmail: new Map<string, User>(),
  books: new Map<string, Book>(),
  progress: new Map<string, ReadingProgress>()
};

export const progressKey = (userId: string, bookId: string) => `${userId}:${bookId}`;

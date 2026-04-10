export interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  displayName: string;
}

export interface Book {
  id: string;
  ownerId: string;
  title: string;
  author?: string;
  format: 'epub' | 'pdf' | 'txt' | 'mobi';
  sizeBytes: number;
  hash: string;
  uploadedAt: string;
}

export interface ReadingProgress {
  userId: string;
  bookId: string;
  percentage: number;
  positionLocator: string;
  updatedAt: string;
}

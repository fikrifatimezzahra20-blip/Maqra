import { Book } from '../types/Book';
import { ReadingSession } from '../types/Session';

export const calculateTotalBooks = (books: Book[]): number => {
  if (!books) return 0;
  return books.length; 
};

export const calculateTotalPages = (books: Book[]): number => {
  if (!books) return 0;
  return books.reduce((total, book) => total + (book.currentPage || 0), 0);
};

export const calculateCompletedBooks = (books: Book[]): number => {
  if (!books) return 0;
  const completedBooks = books.filter((book) => book.status === 'Completed');
  return completedBooks.length;
};

export const calculateReadingTime = (sessions: ReadingSession[]): number => {
  if (!sessions || sessions.length === 0) return 0;
  
  const totalSeconds = sessions.reduce((total, session) => total + (session.duration || 0), 0);
  
  return Math.floor(totalSeconds / 60); 
};


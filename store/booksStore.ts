import { create } from 'zustand';
import { Book } from '../types/Book';

interface BooksState {
  books: Book[];
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: string, updates: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  updateReadingProgress: (id: string, currentPage: number) => void;
  changeStatus: (id: string, status: Book['status']) => void;
}

export const useBooksStore = create<BooksState>((set) => ({
  books: [],
  addBook: (book) => {
    // TODO: Implement addBook logic
  },
  updateBook: (id, updates) => {
    // TODO: Implement updateBook logic
  },
  deleteBook: (id) => {
    // TODO: Implement deleteBook logic
  },
  updateReadingProgress: (id, currentPage) => {
    // TODO: Implement updateReadingProgress logic
  },
  changeStatus: (id, status) => {
    // TODO: Implement changeStatus logic
  },
}));

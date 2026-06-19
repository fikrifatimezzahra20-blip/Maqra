import { create } from 'zustand';
import { Book } from '../types/Book';
import { MOCK_BOOKS } from '../data/books';
import { storage } from '../lib/storage'; 

const BOOKS_STORAGE_KEY = '@maqra_books'; 

interface BooksState {
  books: Book[];
  isLoading: boolean;
  loadBooks: () => Promise<void>;
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: string, updates: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  updateReadingProgress: (id: string, currentPage: number) => void;
  changeStatus: (id: string, status: Book['status']) => void;
}

export const useBooksStore = create<BooksState>((set, get) => ({
  books: [], 
  isLoading: true, 

  loadBooks: async () => {
    set({ isLoading: true });
    const storedBooks = await storage.load(BOOKS_STORAGE_KEY);
    
    if (storedBooks && storedBooks.length > 0) {
      set({ books: storedBooks, isLoading: false });
    } else {
      set({ books: MOCK_BOOKS, isLoading: false });
      await storage.save(BOOKS_STORAGE_KEY, MOCK_BOOKS);
    }
  },

 
  addBook: (book) => {
    const newBook = { ...book, id: Date.now().toString() };
    set((state) => {
      const newBooks = [...state.books, newBook];
      storage.save(BOOKS_STORAGE_KEY, newBooks); 
      return { books: newBooks };
    });
  },

  updateBook: (id, updates) => {
    set((state) => {
      const newBooks = state.books.map((book) => 
        book.id === id ? { ...book, ...updates } : book
      );
      storage.save(BOOKS_STORAGE_KEY, newBooks); 
      return { books: newBooks };
    });
  },

  deleteBook: (id) => {
    set((state) => {
      const newBooks = state.books.filter((book) => book.id !== id);
      storage.save(BOOKS_STORAGE_KEY, newBooks); 
      return { books: newBooks };
    });
  },

updateReadingProgress: (id, currentPage) => {
    set((state) => {
      const newBooks = state.books.map((book) => {
        if (book.id === id) {
          const totalPages = book.pages || 0; 
          const isCompleted = totalPages > 0 && currentPage >= totalPages; 
          return { 
            ...book, 
            currentPage: currentPage, 
            status: (isCompleted ? 'Completed' : 'Reading') as Book['status'] 
          };
        }
        return book;
      });
      storage.save(BOOKS_STORAGE_KEY, newBooks); 
      return { books: newBooks };
    });
  },

  changeStatus: (id, status) => {
    set((state) => {
      const newBooks = state.books.map((book) => 
        book.id === id ? { ...book, status: status } : book
      );
      storage.save(BOOKS_STORAGE_KEY, newBooks);
      return { books: newBooks };
    });
  },
}));
import { useBooksStore } from '../store/booksStore';
import { calculateTotalBooks, calculateTotalPages, calculateCompletedBooks } from '../lib/statistics';

export const useHomeStatsLogic = () => {
  const books = useBooksStore((state) => state.books);

  const totalBooks = calculateTotalBooks(books);
  const totalPages = calculateTotalPages(books);
  const completedBooks = calculateCompletedBooks(books);

  return { totalBooks, totalPages, completedBooks };
};
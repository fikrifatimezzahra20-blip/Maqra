import { useBooksStore } from '../store/booksStore';

export const useBookDetailsLogic = (id: string | string[] | undefined) => {
  const books = useBooksStore((state) => state.books);
  const bookId = Array.isArray(id) ? id[0] : id;
  const book = books.find((b) => b.id === bookId);
  return { book };
};
import { useState, useMemo, useEffect } from 'react';
import { useBooksStore } from '../store/booksStore';

export const useHomeLogic = () => {
  const books = useBooksStore((state) => state.books);
  const isLoading = useBooksStore((state) => state.isLoading);
  const loadBooks = useBooksStore((state) => state.loadBooks);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    loadBooks();
  }, []);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch = 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());

      let matchesFilter = true;
      if (activeFilter === 'Reading') matchesFilter = book.status === 'Reading';
      else if (activeFilter === 'Finished') matchesFilter = book.status === 'Completed';
      else if (activeFilter === 'Arabic') matchesFilter = book.language === 'Arabic';
      else if (activeFilter === 'Amazigh') matchesFilter = book.language === 'Amazigh';
      else if (activeFilter === 'English') matchesFilter = book.language === 'English';

      return matchesSearch && matchesFilter;
    });
  }, [books, searchQuery, activeFilter]);

  return { 
    books: filteredBooks, 
    isLoading, 
    searchQuery, 
    setSearchQuery, 
    activeFilter, 
    setActiveFilter 
  };
};
'use client';

import { useState, useCallback, useEffect } from 'react';
import { DreamBook, DreamLibraryStorage } from '@/types/dream';
import { loadStorage, saveStorage } from '@/lib/storage';

export function useDreamStore() {
  const [storage, setStorage] = useState<DreamLibraryStorage>(() =>
    typeof window !== 'undefined' ? loadStorage() : { version: 1, books: {} }
  );

  useEffect(() => {
    setStorage(loadStorage());
  }, []);

  const saveBook = useCallback((book: DreamBook) => {
    setStorage((prev) => {
      const next = { ...prev, books: { ...prev.books, [book.id]: book } };
      saveStorage(next);
      return next;
    });
  }, []);

  const deleteBook = useCallback((bookId: string) => {
    setStorage((prev) => {
      const books = { ...prev.books };
      delete books[bookId];
      const next = { ...prev, books };
      saveStorage(next);
      return next;
    });
  }, []);

  const getBook = useCallback(
    (bookId: string): DreamBook | null => storage.books[bookId] ?? null,
    [storage]
  );

  const getBooksForWeek = useCallback(
    (weekId: string): (DreamBook | null)[] =>
      Array.from({ length: 7 }, (_, i) => storage.books[`${weekId}-${i}`] ?? null),
    [storage]
  );

  return { storage, saveBook, deleteBook, getBook, getBooksForWeek };
}

'use client';

import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { DreamBook } from '@/types/dream';
import { useDreamStore } from '@/hooks/useDreamStore';
import { useWeek } from '@/hooks/useWeek';
import Shelf from '@/components/shelf/Shelf';
import BookOpen from '@/components/book/BookOpen';
import DreamEditor from '@/components/editor/DreamEditor';
import DeleteConfirm from '@/components/modals/DeleteConfirm';
import ShareModal from '@/components/modals/ShareModal';

type Modal =
  | { type: 'book'; book: DreamBook }
  | { type: 'editor'; dayIndex: number; book?: DreamBook }
  | { type: 'delete'; book: DreamBook }
  | { type: 'share'; book: DreamBook }
  | null;

export default function Home() {
  const { weekId, weekLabel, isCurrentWeek, goToPrevWeek, goToNextWeek, goToCurrentWeek } = useWeek();
  const { saveBook, deleteBook, getBooksForWeek } = useDreamStore();
  const [modal, setModal] = useState<Modal>(null);
  const [fallingIds, setFallingIds] = useState<Set<string>>(new Set());

  const books = getBooksForWeek(weekId);

  const closeModal = useCallback(() => setModal(null), []);

  const handleDelete = useCallback(
    (book: DreamBook) => {
      setModal(null);
      setFallingIds((prev) => new Set(prev).add(book.id));
      setTimeout(() => {
        deleteBook(book.id);
        setFallingIds((prev) => {
          const next = new Set(prev);
          next.delete(book.id);
          return next;
        });
      }, 850);
    },
    [deleteBook]
  );

  return (
    <main className="relative">
      {/* Week navigation */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
        <button
          onClick={goToPrevWeek}
          className="text-[10px] text-white/20 hover:text-white/60 transition-colors tracking-widest px-2 py-1"
        >
          ←
        </button>
        {!isCurrentWeek && (
          <button
            onClick={goToCurrentWeek}
            className="text-[9px] text-white/25 hover:text-white/55 transition-colors tracking-[0.3em] uppercase px-3 border border-white/10 rounded hover:border-white/25 py-1"
          >
            이번 주
          </button>
        )}
        <button
          onClick={goToNextWeek}
          className="text-[10px] text-white/20 hover:text-white/60 transition-colors tracking-widest px-2 py-1"
        >
          →
        </button>
      </div>

      <Shelf
        weekLabel={weekLabel}
        books={books}
        fallingIds={fallingIds}
        onOpenBook={(book) => setModal({ type: 'book', book })}
        onAddDream={(dayIndex) => {
          const existing = books[dayIndex];
          setModal({ type: 'editor', dayIndex, book: existing ?? undefined });
        }}
      />

      <AnimatePresence>
        {modal?.type === 'book' && (
          <BookOpen
            key="book-open"
            book={modal.book}
            onClose={closeModal}
            onShare={() => setModal({ type: 'share', book: (modal as { type: 'book'; book: DreamBook }).book })}
            onDelete={() => setModal({ type: 'delete', book: (modal as { type: 'book'; book: DreamBook }).book })}
          />
        )}
        {modal?.type === 'editor' && (
          <DreamEditor
            key="editor"
            dayIndex={modal.dayIndex}
            weekId={weekId}
            existingBook={modal.book}
            onSave={(book) => {
              saveBook(book);
              closeModal();
            }}
            onClose={closeModal}
          />
        )}
        {modal?.type === 'delete' && (
          <DeleteConfirm
            key="delete"
            book={modal.book}
            onConfirm={() => handleDelete((modal as { type: 'delete'; book: DreamBook }).book)}
            onCancel={closeModal}
          />
        )}
        {modal?.type === 'share' && (
          <ShareModal
            key="share"
            book={modal.book}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

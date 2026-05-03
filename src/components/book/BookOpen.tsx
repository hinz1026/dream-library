'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DreamBook } from '@/types/dream';
import { DAY_FULL_LABELS } from '@/lib/constants';
import BookCover from './BookCover';
import ScenePage from './ScenePage';

interface Props {
  book: DreamBook;
  onClose: () => void;
  onShare: () => void;
  onDelete: () => void;
}

type PageType = 'cover' | number;

export default function BookOpen({ book, onClose, onShare, onDelete }: Props) {
  const [page, setPage] = useState<PageType>('cover');
  const [direction, setDirection] = useState(1);
  const totalScenePages = book.scenes.length;

  const isFirst = page === 'cover';
  const isLast = page === totalScenePages - 1;

  const goNext = useCallback(() => {
    setDirection(1);
    if (page === 'cover') {
      if (totalScenePages > 0) setPage(0);
    } else {
      const n = page as number;
      if (n < totalScenePages - 1) setPage(n + 1);
    }
  }, [page, totalScenePages]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    if (page === 'cover') return;
    const n = page as number;
    if (n === 0) setPage('cover');
    else setPage(n - 1);
  }, [page]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, onClose]);

  const variants = {
    enter: (d: number) => ({ rotateY: d > 0 ? 90 : -90, opacity: 0 }),
    center: { rotateY: 0, opacity: 1 },
    exit: (d: number) => ({ rotateY: d > 0 ? -90 : 90, opacity: 0 }),
  };

  return (
    <motion.div
      className="book-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Book container */}
      <motion.div
        className="relative flex rounded-sm overflow-hidden"
        style={{
          width: 'min(90vw, 900px)',
          height: 'min(85vh, 580px)',
          boxShadow: `0 40px 80px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.05)`,
        }}
        initial={{ scale: 0.6, rotateY: -20, opacity: 0 }}
        animate={{ scale: 1, rotateY: 0, opacity: 1 }}
        exit={{ scale: 0.6, rotateY: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left page: always cover */}
        <div className="relative flex-shrink-0" style={{ width: '42%', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          <BookCover book={book} />
          {/* Spine shadow */}
          <div className="absolute right-0 top-0 bottom-0 w-8 pointer-events-none" style={{ background: 'linear-gradient(to right, transparent, rgba(0,0,0,0.4))' }} />
        </div>

        {/* Right page: scenes */}
        <div className="relative flex-1 overflow-hidden" style={{ background: '#0c0b14' }}>
          <div className="page-flip-wrapper w-full h-full">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page === 'cover' ? 'cover-right' : `scene-${page}`}
                className="absolute inset-0"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                style={{ transformOrigin: 'left center' }}
              >
                {page === 'cover' ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8">
                    <p className="text-[10px] tracking-[0.4em] text-white/25 uppercase mb-6">dream record</p>
                    <h2
                      className="text-2xl text-center font-light text-white/80 leading-snug"
                      style={{ fontFamily: "'Nanum Myeongjo', serif" }}
                    >
                      {book.title || '제목 없는 꿈'}
                    </h2>
                    <div className="mt-4 w-16 h-px bg-white/20" />
                    <p className="mt-4 text-xs text-white/30">{DAY_FULL_LABELS[book.dayIndex]}</p>
                    {totalScenePages > 0 && (
                      <p className="mt-8 text-[10px] text-white/20 tracking-widest animate-pulse">
                        → 넘겨보세요
                      </p>
                    )}
                    {totalScenePages === 0 && (
                      <p className="mt-8 text-xs text-white/25">아직 기록된 장면이 없어요.</p>
                    )}
                  </div>
                ) : (
                  <ScenePage
                    scene={book.scenes[page as number]}
                    pageNumber={(page as number) + 1}
                    totalPages={totalScenePages}
                    color={book.color}
                    isOdd={(page as number) % 2 === 0}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation arrows */}
        {!isFirst && (
          <button
            onClick={goPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full text-white/40 hover:text-white/80 hover:bg-white/10 transition-all z-10"
          >
            ←
          </button>
        )}
        {!isLast && totalScenePages > 0 && (
          <button
            onClick={goNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full text-white/40 hover:text-white/80 hover:bg-white/10 transition-all z-10"
          >
            →
          </button>
        )}

        {/* Top controls */}
        <div className="absolute top-3 right-3 flex gap-2 z-20">
          <button
            onClick={onShare}
            className="text-[10px] tracking-wider text-white/30 hover:text-white/70 px-3 py-1 rounded border border-white/10 hover:border-white/30 transition-all"
          >
            공유
          </button>
          <button
            onClick={onDelete}
            className="text-[10px] tracking-wider text-red-300/40 hover:text-red-300/80 px-3 py-1 rounded border border-red-300/10 hover:border-red-300/30 transition-all"
          >
            버리기
          </button>
          <button
            onClick={onClose}
            className="text-[10px] text-white/30 hover:text-white/70 w-6 h-6 flex items-center justify-center rounded hover:bg-white/10 transition-all"
          >
            ✕
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

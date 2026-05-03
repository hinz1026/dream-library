'use client';

import { motion } from 'framer-motion';
import { DreamBook } from '@/types/dream';
import StarBackground from './StarBackground';
import BookSpine from './BookSpine';

interface Props {
  weekLabel: string;
  books: (DreamBook | null)[];
  fallingIds: Set<string>;
  onOpenBook: (book: DreamBook) => void;
  onAddDream: (dayIndex: number) => void;
}

export default function Shelf({ weekLabel, books, fallingIds, onOpenBook, onAddDream }: Props) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center select-none overflow-hidden">
      <StarBackground />

      {/* Moon glow */}
      <div
        className="fixed pointer-events-none"
        style={{
          top: '8%',
          right: '12%',
          width: 120,
          height: 120,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,240,200,0.12) 0%, rgba(255,240,200,0.04) 50%, transparent 70%)',
          zIndex: 1,
        }}
      />

      {/* Weekly title */}
      <motion.div
        className="relative z-10 text-center mb-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <p className="text-[10px] tracking-[0.5em] text-white/30 uppercase mb-3">dream archive</p>
        <h1
          className="text-2xl md:text-3xl font-light tracking-[0.15em] text-white/80"
          style={{ fontFamily: "'Nanum Myeongjo', serif", textShadow: '0 0 40px rgba(150,120,200,0.4)' }}
        >
          {weekLabel}
        </h1>
        <div className="mt-3 mx-auto w-24 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(180,150,220,0.5), transparent)' }} />
      </motion.div>

      {/* Bookshelf scene */}
      <motion.div
        className="relative z-10 shelf-scene"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
      >
        {/* Books row — horizontally scrollable on mobile */}
        <div className="flex items-end gap-[6px] px-4 md:px-6 overflow-x-auto pb-1"
             style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {books.map((book, i) => (
            <BookSpine
              key={`${i}-${book?.id ?? 'empty'}`}
              book={book}
              dayIndex={i}
              isFalling={book ? fallingIds.has(book.id) : false}
              onOpen={() => book && onOpenBook(book)}
              onAdd={() => onAddDream(i)}
            />
          ))}
        </div>

        {/* Shelf plank */}
        <div
          className="rounded-sm"
          style={{
            height: 22,
            background: 'linear-gradient(to bottom, #9B7A2F 0%, #7A5E1A 35%, #4A3808 100%)',
            borderTop: '2px solid rgba(210,175,80,0.6)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.9), 0 2px 6px rgba(0,0,0,0.7)',
          }}
        />

        {/* Shelf support shadow */}
        <div
          className="mx-auto"
          style={{
            width: '80%',
            height: 12,
            background: 'radial-gradient(ellipse, rgba(0,0,0,0.6) 0%, transparent 70%)',
            marginTop: 4,
          }}
        />
      </motion.div>

      {/* Navigation hint */}
      <motion.p
        className="relative z-10 mt-12 text-[10px] tracking-[0.3em] text-white/20 uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        책을 클릭해 꿈을 펼쳐보세요
      </motion.p>
    </div>
  );
}

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { DreamBook } from '@/types/dream';
import { BOOK_COLOR_MAP, DAY_LABELS } from '@/lib/constants';

interface Props {
  book: DreamBook | null;
  dayIndex: number;
  isFalling: boolean;
  onOpen: () => void;
  onAdd: () => void;
}

const HEIGHTS = [240, 260, 250, 268, 244, 256, 248];
const SPINE_W = 44;

export default function BookSpine({ book, dayIndex, isFalling, onOpen, onAdd }: Props) {
  const height = HEIGHTS[dayIndex];
  const color = book ? BOOK_COLOR_MAP[book.color] : null;
  const label = DAY_LABELS[dayIndex];

  if (!book) {
    return (
      <div
        className="flex flex-col items-center justify-end"
        style={{ width: SPINE_W, height }}
      >
        <button
          onClick={onAdd}
          className="w-full h-full flex flex-col items-center justify-center rounded-sm border border-dashed border-white/10 text-white/20 hover:border-white/30 hover:text-white/40 transition-all duration-300 group"
          style={{ background: 'rgba(255,255,255,0.02)' }}
        >
          <span className="text-xs" style={{ writingMode: 'vertical-rl' }}>{label}</span>
          <span className="mt-2 text-lg group-hover:text-white/50 transition-colors">+</span>
        </button>
      </div>
    );
  }

  return (
    <AnimatePresence>
      {!isFalling && (
        <motion.div
          key={book.id}
          className="flex flex-col items-center justify-end"
          style={{ width: SPINE_W, height }}
          exit={{ y: [0, -18, window.innerHeight + 200], rotate: [0, -4, -50], opacity: [1, 1, 0] }}
          transition={{ duration: 0.8, ease: [0.4, 0, 1, 1] }}
        >
          <motion.button
            onClick={onOpen}
            whileHover={{ y: -14, filter: 'brightness(1.3)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-full h-full relative rounded-t-sm overflow-hidden focus:outline-none"
            style={{
              background: color!.spine,
              boxShadow: `inset -3px 0 8px rgba(0,0,0,0.5), inset 2px 0 4px rgba(255,255,255,0.06), 2px 0 12px rgba(0,0,0,0.5)`,
            }}
          >
            {/* cover thumbnail strip if has image */}
            {book.coverImageUrl && (
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `url(${book.coverImageUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            )}

            {/* top gold edge */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px]"
              style={{ background: 'linear-gradient(to right, rgba(180,140,60,0.3), rgba(220,190,100,0.7), rgba(180,140,60,0.3))' }}
            />

            {/* day label vertical */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
            >
              <span className="text-[11px] tracking-[0.25em] font-light text-white/70 select-none">
                {label}
              </span>
            </div>

            {/* scene count badge */}
            {book.scenes.length > 0 && (
              <div
                className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] text-white/40"
                style={{ writingMode: 'horizontal-tb' }}
              >
                {book.scenes.length}
              </div>
            )}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

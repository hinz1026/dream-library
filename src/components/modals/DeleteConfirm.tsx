'use client';

import { motion } from 'framer-motion';
import { DreamBook } from '@/types/dream';
import { DAY_FULL_LABELS } from '@/lib/constants';

interface Props {
  book: DreamBook;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirm({ book, onConfirm, onCancel }: Props) {
  return (
    <motion.div
      className="book-overlay z-[60]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onCancel}
    >
      <motion.div
        className="rounded-lg p-8 text-center"
        style={{
          width: 'min(90vw, 380px)',
          background: '#0d0c18',
          border: '1px solid rgba(255,100,80,0.15)',
          boxShadow: '0 30px 60px rgba(0,0,0,0.8)',
        }}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-3xl mb-4 opacity-60">🕯️</div>
        <h3
          className="text-base font-light text-white/70 mb-2"
          style={{ fontFamily: "'Nanum Myeongjo', serif" }}
        >
          이 꿈을 버릴까요?
        </h3>
        <p className="text-xs text-white/30 mb-6 leading-relaxed">
          {DAY_FULL_LABELS[book.dayIndex]}의 꿈,<br />
          &ldquo;{book.title || '제목 없는 꿈'}&rdquo;이 사라집니다.
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={onCancel}
            className="text-xs text-white/40 hover:text-white/70 px-5 py-2 rounded border border-white/10 hover:border-white/25 transition-all"
          >
            취소
          </button>
          <button
            onClick={onConfirm}
            className="text-xs text-red-300/60 hover:text-red-300 px-5 py-2 rounded border border-red-300/15 hover:border-red-300/40 transition-all"
          >
            버리기
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { DreamBook } from '@/types/dream';
import { getShareUrl } from '@/lib/shareUtils';
import { DAY_FULL_LABELS } from '@/lib/constants';

interface Props {
  book: DreamBook;
  onClose: () => void;
}

export default function ShareModal({ book, onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const url = getShareUrl(book);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: select input
    }
  };

  return (
    <motion.div
      className="book-overlay z-[60]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="rounded-lg p-7"
        style={{
          width: 'min(90vw, 420px)',
          background: '#0d0c18',
          border: '1px solid rgba(255,255,255,0.07)',
          boxShadow: '0 30px 60px rgba(0,0,0,0.8)',
        }}
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.88, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-[10px] tracking-[0.4em] text-white/25 uppercase mb-1">꿈 공유하기</p>
            <h3
              className="text-sm font-light text-white/70"
              style={{ fontFamily: "'Nanum Myeongjo', serif" }}
            >
              {DAY_FULL_LABELS[book.dayIndex]}의 꿈
            </h3>
          </div>
          <button onClick={onClose} className="text-white/25 hover:text-white/60 transition-colors">✕</button>
        </div>

        <p className="text-xs text-white/35 mb-4 leading-relaxed">
          링크를 복사해 친구에게 보내세요. 친구는 이 꿈을 자신의 서재에 저장할 수 있어요.
        </p>

        <div className="flex gap-2">
          <input
            readOnly
            value={url}
            className="flex-1 text-[10px] text-white/40 px-3 py-2 rounded border border-white/10 bg-white/3 truncate"
            onClick={(e) => (e.target as HTMLInputElement).select()}
          />
          <button
            onClick={copy}
            className={`text-[10px] tracking-wider px-4 py-2 rounded border transition-all flex-shrink-0 ${
              copied
                ? 'text-green-300/70 border-green-300/30 bg-green-300/5'
                : 'text-white/50 border-white/15 hover:text-white/80 hover:border-white/30'
            }`}
          >
            {copied ? '복사됨 ✓' : '복사'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

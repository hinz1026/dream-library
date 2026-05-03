'use client';

import { use, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DreamBook } from '@/types/dream';
import { decodeBook } from '@/lib/shareUtils';
import { useDreamStore } from '@/hooks/useDreamStore';
import BookOpen from '@/components/book/BookOpen';
import StarBackground from '@/components/shelf/StarBackground';

interface Props {
  params: Promise<{ id: string }>;
}

export default function SharePage({ params }: Props) {
  const { id } = use(params);
  const [book, setBook] = useState<DreamBook | null>(null);
  const [saved, setSaved] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const { saveBook } = useDreamStore();

  useEffect(() => {
    const decoded = decodeBook(id);
    if (decoded) setBook(decoded);
    else setInvalid(true);
  }, [id]);

  const handleSave = () => {
    if (!book) return;
    const newId = `imported-${Date.now()}-${book.dayIndex}`;
    saveBook({ ...book, id: newId });
    setSaved(true);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center">
      <StarBackground />

      {invalid && (
        <motion.div
          className="relative z-10 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-white/30 text-sm">유효하지 않은 링크입니다.</p>
        </motion.div>
      )}

      {book && (
        <>
          <BookOpen
            book={book}
            onClose={() => {}}
            onShare={() => {}}
            onDelete={() => {}}
          />
          <motion.div
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {saved ? (
              <p className="text-xs text-green-300/60 tracking-widest">내 서재에 저장되었습니다 ✓</p>
            ) : (
              <button
                onClick={handleSave}
                className="text-xs tracking-wider text-white/50 hover:text-white/80 px-5 py-2 rounded border border-white/15 hover:border-white/35 transition-all"
              >
                내 서재에 저장하기
              </button>
            )}
          </motion.div>
        </>
      )}
    </div>
  );
}

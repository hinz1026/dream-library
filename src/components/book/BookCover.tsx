'use client';

import Image from 'next/image';
import { DreamBook } from '@/types/dream';
import { BOOK_COLOR_MAP, DAY_FULL_LABELS } from '@/lib/constants';

interface Props {
  book: DreamBook;
  compact?: boolean;
}

export default function BookCover({ book, compact }: Props) {
  const color = BOOK_COLOR_MAP[book.color];

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-end overflow-hidden"
      style={{ background: color.bg }}
    >
      {/* Background image */}
      {book.coverImageUrl ? (
        <div className="absolute inset-0">
          <Image
            src={book.coverImageUrl}
            alt="꿈 표지"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%)' }} />
        </div>
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 50% 30%, ${color.light} 0%, ${color.bg} 60%, ${color.dark} 100%)`,
          }}
        >
          {/* Decorative stars on placeholder */}
          {[...Array(compact ? 12 : 20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 2 + 1,
                height: Math.random() * 2 + 1,
                top: `${Math.random() * 80}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5 + 0.2,
              }}
            />
          ))}
        </div>
      )}

      {/* Title overlay */}
      <div className={`relative z-10 text-center pb-6 px-4 ${compact ? 'pb-3 px-2' : ''}`}>
        <p className={`text-white/50 tracking-[0.3em] mb-1 ${compact ? 'text-[8px]' : 'text-[10px]'}`}>
          {DAY_FULL_LABELS[book.dayIndex]}
        </p>
        <h2
          className={`text-white font-light leading-snug ${compact ? 'text-sm' : 'text-lg'}`}
          style={{ fontFamily: "'Nanum Myeongjo', serif", textShadow: '0 2px 12px rgba(0,0,0,0.8)' }}
        >
          {book.title || '제목 없는 꿈'}
        </h2>
        <div className={`mx-auto mt-2 h-px ${compact ? 'w-8' : 'w-12'}`} style={{ background: 'rgba(255,255,255,0.3)' }} />
        {!compact && (
          <p className="mt-2 text-[9px] text-white/30 tracking-[0.2em]">
            {book.scenes.length}개의 장면
          </p>
        )}
      </div>
    </div>
  );
}

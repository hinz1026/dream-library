'use client';

import Image from 'next/image';
import { DreamScene } from '@/types/dream';
import { BookColor } from '@/types/dream';
import { BOOK_COLOR_MAP } from '@/lib/constants';

interface Props {
  scene: DreamScene;
  pageNumber: number;
  totalPages: number;
  color: BookColor;
  isOdd: boolean;
}

export default function ScenePage({ scene, pageNumber, totalPages, color, isOdd }: Props) {
  const colorInfo = BOOK_COLOR_MAP[color];

  return (
    <div className="w-full h-full flex flex-col overflow-hidden" style={{ background: '#0c0b14' }}>
      {isOdd ? (
        /* Odd: image top, text bottom */
        <>
          <div className="relative flex-shrink-0" style={{ height: '55%' }}>
            {scene.imageUrl ? (
              <Image
                src={scene.imageUrl}
                alt={`장면 ${pageNumber}`}
                fill
                className="object-cover"
                sizes="50vw"
              />
            ) : (
              <div
                className="w-full h-full"
                style={{
                  background: `linear-gradient(135deg, ${colorInfo.dark} 0%, ${colorInfo.bg} 50%, ${colorInfo.dark} 100%)`,
                }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-white/10 text-5xl">✦</div>
                </div>
              </div>
            )}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 60%, #0c0b14 100%)' }} />
          </div>
          <div className="flex-1 px-6 py-4 overflow-y-auto">
            <p className="text-white/70 text-sm leading-relaxed tracking-wide font-light" style={{ fontFamily: "'Noto Serif KR', serif" }}>
              {scene.text}
            </p>
          </div>
        </>
      ) : (
        /* Even: text left, image right (side by side) */
        <div className="flex h-full">
          <div className="flex-1 px-6 py-8 overflow-y-auto flex flex-col justify-center">
            <p className="text-white/70 text-sm leading-relaxed tracking-wide font-light" style={{ fontFamily: "'Noto Serif KR', serif" }}>
              {scene.text}
            </p>
          </div>
          <div className="relative flex-shrink-0" style={{ width: '45%' }}>
            {scene.imageUrl ? (
              <Image
                src={scene.imageUrl}
                alt={`장면 ${pageNumber}`}
                fill
                className="object-cover"
                sizes="25vw"
              />
            ) : (
              <div
                className="w-full h-full"
                style={{
                  background: `linear-gradient(135deg, ${colorInfo.bg} 0%, ${colorInfo.dark} 100%)`,
                }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-white/10 text-5xl">✦</div>
                </div>
              </div>
            )}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #0c0b14 0%, transparent 20%)' }} />
          </div>
        </div>
      )}

      {/* Page number */}
      <div className="absolute bottom-3 right-4 text-[9px] text-white/25 tracking-widest">
        {pageNumber} / {totalPages}
      </div>
    </div>
  );
}

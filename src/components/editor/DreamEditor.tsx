'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { nanoid } from 'nanoid';
import { DreamBook, DreamScene } from '@/types/dream';
import { BOOK_COLORS, DAY_FULL_LABELS } from '@/lib/constants';
import { getBookId } from '@/lib/weekUtils';
import { useImageGeneration } from '@/hooks/useImageGeneration';
import SceneInput from './SceneInput';
import GeneratingOverlay from './GeneratingOverlay';

interface Props {
  dayIndex: number;
  weekId: string;
  existingBook?: DreamBook;
  onSave: (book: DreamBook) => void;
  onClose: () => void;
}

export default function DreamEditor({ dayIndex, weekId, existingBook, onSave, onClose }: Props) {
  const [title, setTitle] = useState(existingBook?.title ?? '');
  const [sceneTexts, setSceneTexts] = useState<string[]>(
    existingBook?.scenes.map((s) => s.text) ?? ['']
  );
  const [generating, setGenerating] = useState(false);
  const { generateCover, generateSceneImage } = useImageGeneration();

  const addScene = () => setSceneTexts((prev) => [...prev, '']);
  const updateScene = (i: number, val: string) =>
    setSceneTexts((prev) => prev.map((s, idx) => (idx === i ? val : s)));
  const removeScene = (i: number) =>
    setSceneTexts((prev) => prev.filter((_, idx) => idx !== i));

  const handleSave = async () => {
    const nonEmpty = sceneTexts.filter((t) => t.trim().length > 0);
    if (nonEmpty.length === 0) { onClose(); return; }

    setGenerating(true);

    const scenes: DreamScene[] = nonEmpty.map((text, i) => ({
      id: existingBook?.scenes[i]?.id ?? nanoid(),
      order: i,
      text,
      imageUrl: existingBook?.scenes[i]?.imageUrl ?? null,
      imagePrompt: text.slice(0, 300),
      createdAt: existingBook?.scenes[i]?.createdAt ?? new Date().toISOString(),
    }));

    // Generate cover
    const tempBook: DreamBook = {
      id: getBookId(weekId, dayIndex),
      weekId,
      dayIndex,
      title: title.trim() || `${DAY_FULL_LABELS[dayIndex]}의 꿈`,
      scenes,
      coverImageUrl: existingBook?.coverImageUrl ?? null,
      coverImagePrompt: nonEmpty.join(' ').slice(0, 400),
      color: BOOK_COLORS[dayIndex],
      createdAt: existingBook?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const [coverUrl, ...sceneUrls] = await Promise.all([
      generateCover(scenes),
      ...scenes.map((s) => (s.imageUrl ? Promise.resolve(s.imageUrl) : generateSceneImage(s))),
    ]);

    const finalBook: DreamBook = {
      ...tempBook,
      coverImageUrl: coverUrl || existingBook?.coverImageUrl || null,
      scenes: scenes.map((s, i) => ({ ...s, imageUrl: sceneUrls[i] || s.imageUrl })),
    };

    setGenerating(false);
    onSave(finalBook);
  };

  return (
    <motion.div
      className="book-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative rounded-lg overflow-hidden"
        style={{
          width: 'min(92vw, 560px)',
          maxHeight: '85vh',
          background: '#0d0c18',
          border: '1px solid rgba(255,255,255,0.07)',
          boxShadow: '0 40px 80px rgba(0,0,0,0.8)',
        }}
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence>{generating && <GeneratingOverlay />}</AnimatePresence>

        {/* Header */}
        <div className="px-7 pt-7 pb-5 border-b border-white/5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] tracking-[0.4em] text-white/25 uppercase mb-2">{DAY_FULL_LABELS[dayIndex]}</p>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="꿈의 제목"
                className="text-lg font-light text-white/80 placeholder-white/20 border-none w-full"
                style={{ fontFamily: "'Nanum Myeongjo', serif" }}
              />
            </div>
            <button onClick={onClose} className="text-white/25 hover:text-white/60 transition-colors text-sm ml-4">✕</button>
          </div>
        </div>

        {/* Scenes */}
        <div className="px-7 py-5 overflow-y-auto" style={{ maxHeight: 'calc(85vh - 180px)' }}>
          <p className="text-[10px] tracking-[0.35em] text-white/25 uppercase mb-5">장면 기록</p>
          <div className="space-y-6">
            {sceneTexts.map((text, i) => (
              <SceneInput
                key={i}
                index={i}
                value={text}
                onChange={(val) => updateScene(i, val)}
                onRemove={() => removeScene(i)}
                canRemove={sceneTexts.length > 1}
              />
            ))}
          </div>
          <button
            onClick={addScene}
            className="mt-6 text-[10px] tracking-[0.3em] text-white/25 hover:text-white/50 uppercase transition-colors flex items-center gap-2"
          >
            <span>+</span> 장면 추가
          </button>
        </div>

        {/* Footer */}
        <div className="px-7 py-5 border-t border-white/5 flex justify-between items-center">
          <p className="text-[9px] text-white/20">저장하면 AI가 이미지를 생성합니다</p>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="text-xs text-white/30 hover:text-white/60 px-4 py-2 transition-colors"
            >
              취소
            </button>
            <button
              onClick={handleSave}
              className="text-xs tracking-wider text-white/80 hover:text-white px-5 py-2 rounded border border-white/15 hover:border-white/35 transition-all"
            >
              저장
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

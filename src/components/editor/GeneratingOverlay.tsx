'use client';

import { motion } from 'framer-motion';

export default function GeneratingOverlay() {
  return (
    <motion.div
      className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-lg"
      style={{ background: 'rgba(3, 4, 10, 0.88)', backdropFilter: 'blur(4px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Pulsing star */}
      <motion.div
        className="text-4xl mb-6"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        ✦
      </motion.div>
      <p className="text-sm tracking-[0.3em] text-white/50 uppercase">꿈을 그리는 중</p>
      <p className="mt-2 text-[10px] text-white/25">잠시만 기다려주세요...</p>
    </motion.div>
  );
}

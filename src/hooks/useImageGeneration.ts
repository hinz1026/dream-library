'use client';

import { useState, useCallback } from 'react';
import { DreamScene } from '@/types/dream';

export function useImageGeneration() {
  const [loading, setLoading] = useState(false);

  const generateImage = useCallback(async (prompt: string, type: 'cover' | 'scene'): Promise<string> => {
    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, type }),
      });
      const data = await res.json();
      return data.imageUrl as string;
    } catch {
      return '';
    }
  }, []);

  const generateCover = useCallback(
    async (scenes: DreamScene[]): Promise<string> => {
      setLoading(true);
      const combined = scenes.map((s) => s.text).join('. ').slice(0, 400);
      const url = await generateImage(combined, 'cover');
      setLoading(false);
      return url;
    },
    [generateImage]
  );

  const generateSceneImage = useCallback(
    async (scene: DreamScene): Promise<string> => {
      setLoading(true);
      const url = await generateImage(scene.text.slice(0, 400), 'scene');
      setLoading(false);
      return url;
    },
    [generateImage]
  );

  return { loading, generateCover, generateSceneImage };
}

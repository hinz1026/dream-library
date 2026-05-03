import { DreamLibraryStorage } from '@/types/dream';

const STORAGE_KEY = 'dream-library-v1';

const DEFAULT: DreamLibraryStorage = { version: 1, books: {} };

export function loadStorage(): DreamLibraryStorage {
  if (typeof window === 'undefined') return DEFAULT;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT;
    return JSON.parse(raw) as DreamLibraryStorage;
  } catch {
    return DEFAULT;
  }
}

export function saveStorage(data: DreamLibraryStorage): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

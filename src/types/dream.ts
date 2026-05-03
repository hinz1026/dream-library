export type BookColor =
  | 'deep-purple'
  | 'midnight-blue'
  | 'dark-teal'
  | 'indigo'
  | 'burgundy'
  | 'emerald'
  | 'dark-amber';

export interface DreamScene {
  id: string;
  order: number;
  text: string;
  imageUrl: string | null;
  imagePrompt: string;
  createdAt: string;
}

export interface DreamBook {
  id: string;
  weekId: string;
  dayIndex: number;
  title: string;
  scenes: DreamScene[];
  coverImageUrl: string | null;
  coverImagePrompt: string;
  color: BookColor;
  createdAt: string;
  updatedAt: string;
}

export interface DreamLibraryStorage {
  version: number;
  books: Record<string, DreamBook>;
}

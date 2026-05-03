import { BookColor } from '@/types/dream';

export const DAY_LABELS = ['월', '화', '수', '목', '금', '토', '일'];
export const DAY_FULL_LABELS = ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'];

export const BOOK_COLORS: BookColor[] = [
  'deep-purple',
  'midnight-blue',
  'dark-teal',
  'indigo',
  'burgundy',
  'emerald',
  'dark-amber',
];

export const BOOK_COLOR_MAP: Record<BookColor, { bg: string; light: string; dark: string; spine: string }> = {
  'deep-purple': {
    bg: '#2D1B4E',
    light: '#4A2D7A',
    dark: '#1A0F2E',
    spine: 'linear-gradient(to right, #1A0F2E 0%, #3D2560 40%, #2D1B4E 70%, #1A0F2E 100%)',
  },
  'midnight-blue': {
    bg: '#0D1B3E',
    light: '#1A3060',
    dark: '#070E22',
    spine: 'linear-gradient(to right, #070E22 0%, #1A2D55 40%, #0D1B3E 70%, #070E22 100%)',
  },
  'dark-teal': {
    bg: '#0D2D2A',
    light: '#1A4A46',
    dark: '#071A18',
    spine: 'linear-gradient(to right, #071A18 0%, #1A3D39 40%, #0D2D2A 70%, #071A18 100%)',
  },
  'indigo': {
    bg: '#1A1A4E',
    light: '#2D2D7A',
    dark: '#0E0E2E',
    spine: 'linear-gradient(to right, #0E0E2E 0%, #252565 40%, #1A1A4E 70%, #0E0E2E 100%)',
  },
  'burgundy': {
    bg: '#3D0C11',
    light: '#5C1219',
    dark: '#220609',
    spine: 'linear-gradient(to right, #220609 0%, #4E1018 40%, #3D0C11 70%, #220609 100%)',
  },
  'emerald': {
    bg: '#0D2D1A',
    light: '#1A4A2A',
    dark: '#07180E',
    spine: 'linear-gradient(to right, #07180E 0%, #1A3D25 40%, #0D2D1A 70%, #07180E 100%)',
  },
  'dark-amber': {
    bg: '#2D1900',
    light: '#4A2B00',
    dark: '#180E00',
    spine: 'linear-gradient(to right, #180E00 0%, #3D2200 40%, #2D1900 70%, #180E00 100%)',
  },
};

export const COVER_PROMPT_PREFIX =
  'Dreamlike book cover art, dark surreal fantasy oil painting, no text, muted jewel tones, cinematic lighting, highly detailed: ';

export const SCENE_PROMPT_PREFIX =
  'Ethereal dream illustration, dark fantasy watercolor and ink, soft hazy atmosphere, cinematic: ';

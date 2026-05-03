import { DreamBook } from '@/types/dream';

export function encodeBook(book: DreamBook): string {
  try {
    return btoa(encodeURIComponent(JSON.stringify(book)));
  } catch {
    return '';
  }
}

export function decodeBook(encoded: string): DreamBook | null {
  try {
    return JSON.parse(decodeURIComponent(atob(encoded))) as DreamBook;
  } catch {
    return null;
  }
}

export function getShareUrl(book: DreamBook): string {
  const encoded = encodeBook(book);
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/share/${encoded}`;
  }
  return `/share/${encoded}`;
}

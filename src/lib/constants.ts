// Constants for the AI-Native Book Website

export const SITE_TITLE = 'AI-Native Driven Development';
export const SITE_DESCRIPTION = 'A comprehensive guide to AI-Native development practices';

export const CHAPTER_COUNT = 5;
export const TOPICS_PER_CHAPTER = 2;

export const LOCAL_STORAGE_KEYS = {
  THEME: 'theme-preference',
  WAITLIST: 'waitlist-entries',
  CHAPTER_PROGRESS: 'chapter-progress',
} as const;

export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export const ROUTES = {
  HOME: '/',
  BOOK: '/book',
  ABOUT: '/about',
  CONTACT: '/contact',
} as const;
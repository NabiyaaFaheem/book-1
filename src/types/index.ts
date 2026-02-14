// Type definitions for the AI-Native Book Website

export interface BookContent {
  id: string;
  title: string;
  content: string; // MDX-formatted content
  topics: string[];
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface WaitlistEntry {
  email: string;
  timestamp: Date;
  status: 'active' | 'unsubscribed';
}

export interface ChapterProgress {
  chapterId: string;
  progress: number; // 0-100 percentage
  completed: boolean;
}
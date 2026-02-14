'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface ChapterNavProps {
  chapters: { id: string; title: string }[];
}

export function ChapterNav({ chapters }: ChapterNavProps) {
  const pathname = usePathname();
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);

  useEffect(() => {
    // Extract chapter ID from current path
    const pathParts = pathname.split('/');
    const chapterId = pathParts[pathParts.length - 1];
    
    // Find the index of the current chapter
    const index = chapters.findIndex(chapter => chapter.id === chapterId);
    if (index !== -1) {
      setCurrentChapterIndex(index);
    }
  }, [pathname, chapters]);

  const prevChapter = currentChapterIndex > 0 ? chapters[currentChapterIndex - 1] : null;
  const nextChapter = currentChapterIndex < chapters.length - 1 ? chapters[currentChapterIndex + 1] : null;

  return (
    <div className="flex justify-between items-center py-6">
      {prevChapter ? (
        <Link 
          href={`/book/${prevChapter.id}`} 
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity"
        >
          ← Previous: {prevChapter.title}
        </Link>
      ) : (
        <div></div> // Empty div to maintain spacing
      )}
      
      <div className="text-sm text-muted-foreground">
        Chapter {currentChapterIndex + 1} of {chapters.length}
      </div>
      
      {nextChapter ? (
        <Link 
          href={`/book/${nextChapter.id}`} 
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity"
        >
          Next: {nextChapter.title} →
        </Link>
      ) : (
        <div></div> // Empty div to maintain spacing
      )}
    </div>
  );
}
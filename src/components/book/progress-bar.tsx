'use client';

import { useState, useEffect } from 'react';

interface ProgressBarProps {
  totalChapters: number;
  completedChapters: number;
}

export function ProgressBar({ totalChapters, completedChapters }: ProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Calculate progress percentage
    const calculatedProgress = totalChapters > 0 
      ? Math.round((completedChapters / totalChapters) * 100) 
      : 0;
    
    setProgress(calculatedProgress);
  }, [totalChapters, completedChapters]);

  return (
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-4">
      <div
        className="bg-primary h-2.5 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      ></div>
      <div className="text-xs text-muted-foreground mt-1">
        {completedChapters} of {totalChapters} chapters completed
      </div>
    </div>
  );
}
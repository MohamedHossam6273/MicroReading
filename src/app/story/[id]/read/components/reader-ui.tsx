'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { Story } from '@/types';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Expand,
  Shrink,
  Home,
} from 'lucide-react';

interface ReaderUIProps {
  story: Story;
  initialChapterIndex: number;
}

const fontSizes = [
  'text-lg',
  'text-xl',
  'text-2xl',
  'text-3xl',
  'text-4xl',
];

export default function ReaderUI({ story, initialChapterIndex }: ReaderUIProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [currentChapterIndex, setCurrentChapterIndex] = useState(initialChapterIndex);
  const [fontSizeIndex, setFontSizeIndex] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const readerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentChapterIndex(initialChapterIndex);
  }, [initialChapterIndex]);

  useEffect(() => {
    const newPath = `/story/${story.id}/read/${currentChapterIndex}`;
    if (pathname !== newPath) {
      router.push(newPath);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentChapterIndex, story.id, router]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const goToChapter = (index: number) => {
    if (index >= 0 && index < story.chapters.length) {
      setCurrentChapterIndex(index);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      readerRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };
  
  const changeFontSize = (direction: 'increase' | 'decrease') => {
    if (direction === 'increase' && fontSizeIndex < fontSizes.length - 1) {
      setFontSizeIndex(fontSizeIndex + 1);
    } else if (direction === 'decrease' && fontSizeIndex > 0) {
      setFontSizeIndex(fontSizeIndex - 1);
    }
  };
  
  const progress = ((currentChapterIndex + 1) / story.chapters.length) * 100;

  return (
    <div ref={readerRef} className="flex flex-col h-full w-full bg-background p-4 sm:p-6 md:p-8">
      <header className="flex-shrink-0 mb-4">
        <div className="flex justify-between items-center mb-2">
            <h1 className="font-headline text-2xl font-bold truncate">{story.title}</h1>
            <Button variant="ghost" size="icon" onClick={() => router.push(`/story/${story.id}`)}>
                <Home className="h-5 w-5" />
                <span className="sr-only">العودة لصفحة القصة</span>
            </Button>
        </div>
        <p className="text-muted-foreground">
          الفصل {currentChapterIndex + 1} من {story.chapters.length}
        </p>
        <Progress value={progress} className="mt-2" />
      </header>

      <main className="flex-grow overflow-y-auto flex items-center justify-center">
        <div className="max-w-4xl w-full">
            <p className={`${fontSizes[fontSizeIndex]} leading-loose text-foreground/90 whitespace-pre-wrap`}>
                {story.chapters[currentChapterIndex]}
            </p>
        </div>
      </main>

      <footer className="flex-shrink-0 mt-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={() => changeFontSize('decrease')} disabled={fontSizeIndex === 0}>
                <ZoomOut className="h-5 w-5" />
            </Button>
            <span className="w-12 text-center text-sm text-muted-foreground">حجم الخط</span>
            <Button variant="outline" size="icon" onClick={() => changeFontSize('increase')} disabled={fontSizeIndex === fontSizes.length - 1}>
                <ZoomIn className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={toggleFullscreen} className="ms-4">
                {isFullscreen ? <Shrink className="h-5 w-5" /> : <Expand className="h-5 w-5" />}
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <Button onClick={() => goToChapter(currentChapterIndex - 1)} disabled={currentChapterIndex === 0} size="lg">
              <ChevronRight className="h-5 w-5 me-2" />
              السابق
            </Button>
            <Button onClick={() => goToChapter(currentChapterIndex + 1)} disabled={currentChapterIndex === story.chapters.length - 1} size="lg">
              التالي
              <ChevronLeft className="h-5 w-5 ms-2" />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}

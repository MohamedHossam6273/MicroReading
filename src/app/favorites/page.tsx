'use client';

import { useFavorites } from '@/hooks/use-favorites';
import { stories } from '@/lib/stories';
import StoryCard from '@/components/story-card';
import { useMemo } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  const favoriteStories = useMemo(
    () => stories.filter((story) => favorites.includes(story.id)),
    [favorites]
  );

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-headline text-4xl font-bold">المفضلة</h1>
        <Button variant="ghost" asChild>
          <Link href="/">
             <ArrowLeft className="me-2 h-4 w-4" />
            العودة للمكتبة
          </Link>
        </Button>
      </div>
      {favoriteStories.length > 0 ? (
        <div className="[column-count:1] sm:[column-count:2] md:[column-count:3] lg:[column-count:4] xl:[column-count:5] gap-4 space-y-4">
          {favoriteStories.map((story) => (
            <div key={story.id} className="break-inside-avoid">
              <StoryCard story={story} className="h-96" />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">لم تقم بإضافة أي قصة إلى المفضلة بعد.</p>
        </div>
      )}
    </div>
  );
}

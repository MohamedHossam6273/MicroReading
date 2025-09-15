'use client';

import { useFavorites } from '@/hooks/use-favorites';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FavoriteButtonProps {
  storyId: string;
}

export default function FavoriteButton({ storyId }: FavoriteButtonProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(storyId);

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(storyId);
    } else {
      addFavorite(storyId);
    }
  };

  return (
    <Button variant="outline" size="lg" onClick={toggleFavorite} aria-label="أضف إلى المفضلة">
      <Heart className={cn('me-2 h-5 w-5', favorite ? 'fill-destructive text-destructive' : '')} />
      {favorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
    </Button>
  );
}

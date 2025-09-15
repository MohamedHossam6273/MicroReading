import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Story } from '@/types';

interface StoryCardProps {
  story: Story;
  className?: string;
}

export default function StoryCard({ story, className }: StoryCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === story.coverImageId);
  const imageUrl = placeholder?.imageUrl || 'https://picsum.photos/seed/placeholder/400/600';
  const imageHint = placeholder?.imageHint || 'book cover';

  return (
    <Link href={`/story/${story.id}`} className="block group">
      <Card
        className={cn(
          'relative w-full overflow-hidden rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl',
          className
        )}
      >
        <Image
          src={imageUrl}
          alt={`غلاف قصة ${story.title}`}
          fill
          className="object-cover transition-opacity duration-300 group-hover:opacity-75"
          data-ai-hint={imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <CardContent className="absolute bottom-0 w-full p-4">
          <h3 className="font-headline text-2xl font-bold text-white drop-shadow-md">
            {story.title}
          </h3>
        </CardContent>
      </Card>
    </Link>
  );
}

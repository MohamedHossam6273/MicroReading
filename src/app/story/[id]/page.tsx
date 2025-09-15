import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { stories } from '@/lib/stories';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { BookOpen } from 'lucide-react';
import FavoriteButton from './components/favorite-button';
import ScheduleTool from './components/schedule-tool';
import { Card } from '@/components/ui/card';

export function generateStaticParams() {
  return stories.map((story) => ({
    id: story.id,
  }));
}

export default function StoryInfoPage({ params }: { params: { id: string } }) {
  const story = stories.find((s) => s.id === params.id);

  if (!story) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === story.coverImageId);
  const imageUrl = placeholder?.imageUrl || 'https://picsum.photos/seed/placeholder/600/800';
  const imageHint = placeholder?.imageHint || 'book cover';

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
      <div className="md:col-span-1">
        <Card className="overflow-hidden rounded-lg shadow-xl">
          <Image
            src={imageUrl}
            alt={`غلاف قصة ${story.title}`}
            width={600}
            height={800}
            className="w-full h-auto object-cover"
            data-ai-hint={imageHint}
            priority
          />
        </Card>
      </div>

      <div className="md:col-span-2 flex flex-col space-y-6">
        <div>
          <h1 className="font-headline text-4xl lg:text-5xl font-extrabold mb-2">{story.title}</h1>
          <p className="text-xl text-muted-foreground font-medium">بواسطة {story.author}</p>
        </div>

        <p className="text-lg leading-relaxed">{story.description}</p>
        
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href={`/story/${story.id}/read/0`}>
              <BookOpen className="me-2 h-5 w-5" />
              ابدأ القراءة
            </Link>
          </Button>
          <ScheduleTool story={story} />
          <FavoriteButton storyId={story.id} />
        </div>
      </div>
    </div>
  );
}

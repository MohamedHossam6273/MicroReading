'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { stories } from '@/lib/stories';
import StoryCard from '@/components/story-card';
import ActionCard from '@/components/action-card';
import { Heart, Shuffle } from 'lucide-react';
import type { Story } from '@/types';

type DisplayItem = {
  type: 'story' | 'action';
  id: string;
  component: React.ReactNode;
};

const cardHeights = ['h-80', 'h-96', 'h-[28rem]', 'h-[32rem]'];

export default function Home() {
  const router = useRouter();

  const handleRandomStory = () => {
    const randomIndex = Math.floor(Math.random() * stories.length);
    const randomStoryId = stories[randomIndex].id;
    router.push(`/story/${randomStoryId}`);
  };

  const displayItems = React.useMemo(() => {
    const storyItems: DisplayItem[] = stories.map((story) => {
      const randomHeight = cardHeights[Math.floor(Math.random() * cardHeights.length)];
      return {
        type: 'story',
        id: story.id,
        component: <StoryCard story={story} className={randomHeight} />,
      };
    });

    const actionItems: DisplayItem[] = [
      {
        type: 'action',
        id: 'action-favorites',
        component: (
          <ActionCard
            title="المفضلة"
            icon={<Heart className="w-12 h-12" />}
            href="/favorites"
            className={cardHeights[1]}
          />
        ),
      },
      {
        type: 'action',
        id: 'action-random',
        component: (
          <ActionCard
            title="اختر لي قصة"
            icon={<Shuffle className="w-12 h-12" />}
            onClick={handleRandomStory}
            className={cardHeights[0]}
          />
        ),
      },
    ];

    const allItems = [...storyItems, ...actionItems];

    // Shuffle the array for random placement
    for (let i = allItems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allItems[i], allItems[j]] = [allItems[j], allItems[i]];
    }

    return allItems;
  }, [router]);

  return (
    <div
      className="gap-4 space-y-4"
      style={{
        columnCount: 1,
        sm: { columnCount: 2 },
        md: { columnCount: 3 },
        lg: { columnCount: 4 },
      }}
    >
      <div className="[column-count:1] sm:[column-count:2] md:[column-count:3] lg:[column-count:4] xl:[column-count:5] gap-4 space-y-4">
        {displayItems.map((item) => (
          <div key={item.id} className="break-inside-avoid">
            {item.component}
          </div>
        ))}
      </div>
    </div>
  );
}

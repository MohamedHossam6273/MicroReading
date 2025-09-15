import { notFound } from 'next/navigation';
import { stories } from '@/lib/stories';
import ReaderUI from '../components/reader-ui';

export function generateStaticParams() {
  const params: { id: string; chapterIndex: string }[] = [];
  stories.forEach((story) => {
    story.chapters.forEach((_, index) => {
      params.push({ id: story.id, chapterIndex: index.toString() });
    });
  });
  return params;
}

export default function ReadChapterPage({ params }: { params: { id:string; chapterIndex: string } }) {
  const story = stories.find((s) => s.id === params.id);
  const chapterIndex = parseInt(params.chapterIndex, 10);

  if (!story || isNaN(chapterIndex) || chapterIndex < 0 || chapterIndex >= story.chapters.length) {
    notFound();
  }

  return <ReaderUI story={story} initialChapterIndex={chapterIndex} />;
}

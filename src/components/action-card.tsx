'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ActionCardProps {
  title: string;
  icon: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function ActionCard({ title, icon, href, onClick, className }: ActionCardProps) {
  const content = (
    <Card
      className={cn(
        'group relative w-full overflow-hidden rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl bg-primary/80 text-primary-foreground flex items-center justify-center',
        className
      )}
    >
      <CardContent className="p-6 flex flex-col items-center justify-center gap-4 text-center">
        {icon}
        <h3 className="font-headline text-2xl font-bold">{title}</h3>
      </CardContent>
    </Card>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return <button onClick={onClick} className="w-full text-start">{content}</button>;
}

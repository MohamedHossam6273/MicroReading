import Link from 'next/link';
import { ThemeSwitcher } from './theme-switcher';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-headline text-2xl font-bold">نصوص مُجزَّأة</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <Link href="/" className="md:hidden">
             <span className="font-headline text-xl font-bold">نصوص مُجزَّأة</span>
          </Link>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}

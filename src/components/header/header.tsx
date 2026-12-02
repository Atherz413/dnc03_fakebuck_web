import Link from 'next/link';
import { Logo } from '@/components/logo';
import { TooltipProvider } from '@/components/ui/tooltip';
import { HeaderActions } from './header-actions';
import { HeaderNav } from './header-nav';
import { HeaderSearch } from './header-search';

// The top bar of every signed-in page: logo and search on the left, the main
// tabs in the middle, round action buttons and the account on the right.
export function Header() {
  return (
    <TooltipProvider delayDuration={300}>
      <header className="sticky top-0 z-50 grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 bg-card px-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Link href="/" aria-label="Fakebuck หน้าหลัก">
            <Logo className="text-3xl" />
          </Link>
          <HeaderSearch />
        </div>
        <HeaderNav />
        <HeaderActions />
      </header>
    </TooltipProvider>
  );
}

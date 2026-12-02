import Link from 'next/link';
import { Logo } from '@/components/logo';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AccountMenu } from './account-menu';
import { HeaderNav } from './header-nav';

// The top bar of every signed-in page, laid out like Facebook's: logo on the
// left, tabs in the middle, account menu on the right. It shows only what
// works; search and the round action buttons come with their features.
export function Header() {
  return (
    <TooltipProvider delayDuration={300}>
      <header className="sticky top-0 z-50 grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 bg-card px-4 shadow-sm">
        <div className="flex items-center">
          <Link href="/" aria-label="Fakebuck หน้าหลัก">
            <Logo className="text-3xl" />
          </Link>
        </div>
        <HeaderNav />
        <div className="flex items-center justify-end">
          <AccountMenu />
        </div>
      </header>
    </TooltipProvider>
  );
}

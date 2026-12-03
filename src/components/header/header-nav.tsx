'use client';

import { HouseIcon, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

// Only pages that exist; add a tab when its page is built (Facebook also has
// video, Marketplace, groups and gaming).
const NAV_ITEMS: NavItem[] = [{ href: '/', label: 'หน้าหลัก', icon: HouseIcon }];

function isActive(pathname: string, href: string): boolean {
  return href === '/'
    ? pathname === '/'
    : pathname === href || pathname.startsWith(`${href}/`);
}

// The tabs in the middle of the header: the current one is blue with a bar
// along the bottom edge.
export function HeaderNav() {
  // usePathname() suspends on pages whose path is known only at request time
  // (a dynamic segment such as /profile/[userId]), and the build fails
  // without a boundary. The fallback, with no tab active, goes into the
  // prerendered shell.
  return (
    <Suspense fallback={<NavTabs pathname={null} />}>
      <CurrentNavTabs />
    </Suspense>
  );
}

function CurrentNavTabs() {
  return <NavTabs pathname={usePathname()} />;
}

// pathname is null while it isn't known yet: no tab is active then.
function NavTabs({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="เมนูหลัก" className="hidden h-full md:flex">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname !== null && isActive(pathname, href);

        return (
          <Tooltip key={href}>
            <TooltipTrigger asChild>
              <Link
                href={href}
                aria-label={label}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group relative flex h-full w-20 items-center justify-center py-1 lg:w-28',
                  active ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                <span
                  className={cn(
                    'flex h-full w-full items-center justify-center rounded-lg',
                    !active && 'group-hover:bg-muted',
                  )}
                >
                  <Icon className="size-6" />
                </span>
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-0.75 bg-primary" />
                )}
              </Link>
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
          </Tooltip>
        );
      })}
    </nav>
  );
}

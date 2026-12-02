'use client';

import {
  Gamepad2Icon,
  HouseIcon,
  StoreIcon,
  TvMinimalPlayIcon,
  UsersIcon,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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

// Only "/" exists so far; the other routes come with their features.
const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'หน้าหลัก', icon: HouseIcon },
  { href: '/watch', label: 'วิดีโอ', icon: TvMinimalPlayIcon },
  { href: '/marketplace', label: 'Marketplace', icon: StoreIcon },
  { href: '/groups', label: 'กลุ่ม', icon: UsersIcon },
  { href: '/gaming', label: 'เกม', icon: Gamepad2Icon },
];

function isActive(pathname: string, href: string): boolean {
  return href === '/'
    ? pathname === '/'
    : pathname === href || pathname.startsWith(`${href}/`);
}

// The tabs in the middle of the header: the current one is blue with a bar
// along the bottom edge.
export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="เมนูหลัก" className="hidden h-full md:flex">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = isActive(pathname, href);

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

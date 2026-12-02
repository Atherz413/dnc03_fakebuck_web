'use client';

import {
  ChevronRightIcon,
  CircleHelpIcon,
  LogOutIcon,
  MessageSquareWarningIcon,
  MoonIcon,
  SettingsIcon,
  UserIcon,
  type LucideIcon,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { logoutAction } from '@/features/auth/actions/logout.action';

interface MenuLink {
  label: string;
  icon: LucideIcon;
  // Opens a sub-menu on Facebook; shown as a chevron.
  hasSubmenu: boolean;
}

// Not wired up yet: these features don't exist.
const MENU_LINKS: MenuLink[] = [
  {
    label: 'การตั้งค่าและความเป็นส่วนตัว',
    icon: SettingsIcon,
    hasSubmenu: true,
  },
  {
    label: 'ความช่วยเหลือและการสนับสนุน',
    icon: CircleHelpIcon,
    hasSubmenu: true,
  },
  { label: 'การแสดงผลและการเข้าถึง', icon: MoonIcon, hasSubmenu: true },
  {
    label: 'ให้ความคิดเห็น',
    icon: MessageSquareWarningIcon,
    hasSubmenu: false,
  },
];

// The gray circle each menu item's icon sits in.
function ItemIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary">
      <Icon />
    </span>
  );
}

// The account button on the right of the header and its menu, ending with
// "ออกจากระบบ" as on Facebook.
export function AccountMenu() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function logout() {
    startTransition(async () => {
      try {
        await logoutAction();
      } catch (error) {
        // The Next.js server was unreachable: the cookie is still there, so
        // stay on the page.
        console.error(error);
        return;
      }

      // Inside startTransition so isPending lasts until /login has rendered.
      startTransition(() => router.push('/login'));
    });
  }

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon-round" aria-label="บัญชีของคุณ">
              {/* No profile picture yet: the header doesn't load the user. */}
              <Avatar size="lg">
                <AvatarFallback>
                  <UserIcon />
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent>บัญชีของคุณ</TooltipContent>
      </Tooltip>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuGroup>
          {MENU_LINKS.map(({ label, icon, hasSubmenu }) => (
            <DropdownMenuItem key={label} size="lg">
              <ItemIcon icon={icon} />
              {label}
              {hasSubmenu && <ChevronRightIcon className="ml-auto" />}
            </DropdownMenuItem>
          ))}
          <DropdownMenuItem size="lg" disabled={isPending} onSelect={logout}>
            <ItemIcon icon={LogOutIcon} />
            ออกจากระบบ
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <p className="px-2 pt-1 pb-2 text-xs text-muted-foreground">
          ความเป็นส่วนตัว · ข้อกำหนด · Fakebuck © 2026
        </p>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

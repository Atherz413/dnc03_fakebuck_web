'use client';

import { LogOutIcon, UserIcon, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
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

// The gray circle each menu item's icon sits in.
function ItemIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary">
      <Icon />
    </span>
  );
}

// The account button on the right of the header and its menu, styled like
// Facebook's. Holds only items whose features exist.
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
        {/* The raised profile card at the top of Facebook's menu. */}
        <div className="mb-2 rounded-lg p-1 shadow-md">
          <DropdownMenuGroup>
            <DropdownMenuItem size="lg" asChild>
              <Link href="/profile">
                {/* Name and picture come once the header loads the user. */}
                <Avatar size="lg">
                  <AvatarFallback>
                    <UserIcon />
                  </AvatarFallback>
                </Avatar>
                โปรไฟล์ของคุณ
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </div>
        <DropdownMenuGroup>
          <DropdownMenuItem size="lg" disabled={isPending} onSelect={logout}>
            <ItemIcon icon={LogOutIcon} />
            ออกจากระบบ
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

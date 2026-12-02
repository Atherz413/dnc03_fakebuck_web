import {
  BellIcon,
  LayoutGridIcon,
  MessageCircleIcon,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { AccountMenu } from './account-menu';

interface Action {
  label: string;
  icon: LucideIcon;
}

// Not wired up yet: these features don't exist.
const ACTIONS: Action[] = [
  { label: 'เมนู', icon: LayoutGridIcon },
  { label: 'Messenger', icon: MessageCircleIcon },
  { label: 'การแจ้งเตือน', icon: BellIcon },
];

// The round buttons on the right of the header, ending with the account menu.
export function HeaderActions() {
  return (
    <div className="flex items-center justify-end gap-2">
      {ACTIONS.map(({ label, icon: Icon }) => (
        <Tooltip key={label}>
          <TooltipTrigger asChild>
            <Button variant="secondary" size="icon-round" aria-label={label}>
              <Icon />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
      <AccountMenu />
    </div>
  );
}

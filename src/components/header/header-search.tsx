import { SearchIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group';

// Not wired up yet: there is no search feature. On narrow screens it shrinks
// to a round icon button, as on Facebook.
export function HeaderSearch() {
  return (
    <>
      <InputGroup variant="pill" className="hidden w-60 xl:flex">
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          placeholder="ค้นหาบน Fakebuck"
          aria-label="ค้นหาบน Fakebuck"
        />
      </InputGroup>
      <Button
        variant="secondary"
        size="icon-round"
        aria-label="ค้นหาบน Fakebuck"
        className="xl:hidden"
      >
        <SearchIcon />
      </Button>
    </>
  );
}

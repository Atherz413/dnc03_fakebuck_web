import { UserIcon } from 'lucide-react';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { profileName } from '../format';
import type { Profile } from '../types';

// The top of a profile page, laid out like Facebook's: a wide cover photo with
// rounded bottom corners, the profile picture overlapping its lower edge, and
// the name beside it (below it on narrow screens).
export function ProfileHeader({ profile }: { profile: Profile }) {
  const name = profileName(profile);

  return (
    <section className="bg-card shadow-sm">
      <div className="mx-auto max-w-5xl">
        <div className="relative aspect-[2.7/1] max-h-100 overflow-hidden rounded-b-lg bg-linear-to-b from-muted to-secondary">
          {profile.coverImageUrl && (
            // unoptimized: the image host isn't known yet, so it can't be
            // listed in next.config remotePatterns.
            <Image
              src={profile.coverImageUrl}
              alt=""
              fill
              unoptimized
              priority
              className="object-cover"
            />
          )}
        </div>
        <div className="flex flex-col items-center gap-4 px-4 pb-6 md:flex-row md:items-end md:px-8">
          <Avatar size="xl" className="-mt-21 md:-mt-8">
            {profile.profileImageUrl && (
              <AvatarImage src={profile.profileImageUrl} alt={name} />
            )}
            <AvatarFallback>
              <UserIcon />
            </AvatarFallback>
          </Avatar>
          <h1 className="text-3xl font-bold md:pb-4">{name}</h1>
        </div>
      </div>
    </section>
  );
}

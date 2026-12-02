import type { Metadata } from 'next';
import { ProfileHeader } from '@/features/profile/components/profile-header';
import { ProfileIntro } from '@/features/profile/components/profile-intro';
import type { Profile } from '@/features/profile/types';

export const metadata: Metadata = {
  title: 'โปรไฟล์ | Fakebuck',
};

// Placeholder until the page loads the signed-in user from the API: shaped
// like a newly registered user, who has no name, bio or pictures yet.
const PLACEHOLDER_PROFILE: Profile = {
  displayName: null,
  bio: null,
  profileImageUrl: null,
  coverImageUrl: null,
  createdAt: '2026-12-01T05:30:00.000Z',
};

export default function ProfilePage() {
  const profile = PLACEHOLDER_PROFILE;

  return (
    <>
      <ProfileHeader profile={profile} />
      {/* Left: intro. Right: kept empty for posts, as on Facebook. */}
      <div className="mx-auto grid max-w-5xl gap-4 p-4 md:grid-cols-5">
        <div className="md:col-span-2">
          <ProfileIntro profile={profile} />
        </div>
      </div>
    </>
  );
}

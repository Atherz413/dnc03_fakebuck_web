import type { Metadata } from 'next';
import { ProfileHeader } from '@/features/profile/components/profile-header';
import { ProfileIntro } from '@/features/profile/components/profile-intro';
import { profileName } from '@/features/profile/format';
import { loadProfile } from '@/features/profile/load-profile';

export async function generateMetadata({
  params,
}: PageProps<'/profile/[userId]'>): Promise<Metadata> {
  const { userId } = await params;
  const profile = await loadProfile(userId);

  return { title: `${profileName(profile)} | Fakebuck` };
}

// Anyone's profile, the signed-in user's included. Waits behind the
// skeleton in ../loading.tsx: the id is only known at request time.
export default async function UserProfilePage({
  params,
}: PageProps<'/profile/[userId]'>) {
  const { userId } = await params;
  const profile = await loadProfile(userId);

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

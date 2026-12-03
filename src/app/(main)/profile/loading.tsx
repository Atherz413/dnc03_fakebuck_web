import { ProfileSkeleton } from '@/features/profile/components/profile-skeleton';

// The Suspense boundary that /profile and /profile/[userId] need: both read
// the cookie and call the API, which happens only at request time.
export default function ProfileLoading() {
  return <ProfileSkeleton />;
}

import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/features/auth/current-user';

export const metadata: Metadata = {
  title: 'โปรไฟล์ | Fakebuck',
};

// "Your profile" in the account menu links here, because the header doesn't
// load the user and so can't link to /profile/<id> itself.
export default async function MyProfilePage() {
  const me = await getCurrentUser();

  redirect(`/profile/${me.id}`);
}

import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getMe } from '@/features/auth/api/auth.api';
import type { User } from '@/features/auth/types';
import { redirectIfUnauthenticated } from '@/lib/auth-redirect';

export const metadata: Metadata = {
  title: 'โปรไฟล์ | Fakebuck',
};

// "Your profile" in the account menu links here, because the header doesn't
// load the user and so can't link to /profile/<id> itself.
export default async function MyProfilePage() {
  let me: User;

  try {
    me = await getMe();
  } catch (error) {
    redirectIfUnauthenticated(error);
    throw error;
  }

  // Outside the try: redirect() works by throwing.
  redirect(`/profile/${me.id}`);
}

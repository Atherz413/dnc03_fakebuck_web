import 'server-only';

import { notFound } from 'next/navigation';
import { cache } from 'react';
import { ApiError } from '@/lib/api';
import { redirectIfUnauthenticated } from '@/lib/auth-redirect';
import { getProfile } from './api/profile.api';
import type { Profile } from './types';

// For the profile page and its metadata: cache() makes them share one API
// call per request. Turns the API's errors into what the page should do:
// not-found UI for an unknown user, /login for a rejected token, and the
// error boundary for anything else.
export const loadProfile = cache(async (userId: string): Promise<Profile> => {
  try {
    return await getProfile(userId);
  } catch (error) {
    if (error instanceof ApiError && error.code === 'USER_NOT_FOUND') {
      notFound();
    }

    redirectIfUnauthenticated(error);
    throw error;
  }
});

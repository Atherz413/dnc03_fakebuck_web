import 'server-only';

import { cache } from 'react';
import { redirectIfUnauthenticated } from '@/lib/auth-redirect';
import { getMe } from './api/auth.api';
import type { User } from './types';

// The signed-in user, for pages. cache() makes every caller in one request
// (a page, its metadata, the header later on) share one call to the API. A
// rejected token signs the user out; any other error goes to error.tsx.
//
// Not 'use cache: private': that would keep the user in the browser for
// minutes, so a deleted account or an expired token would still show.
export const getCurrentUser = cache(async (): Promise<User> => {
  try {
    return await getMe();
  } catch (error) {
    redirectIfUnauthenticated(error);
    throw error;
  }
});

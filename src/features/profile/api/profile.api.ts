import 'server-only';

import { api, type ApiSuccess } from '@/lib/api';
import { authHeaders } from '@/lib/session';
import type { Profile } from '../types';

// Throws ApiError on failure; USER_NOT_FOUND for an unknown id or one that
// isn't a UUID.
export async function getProfile(userId: string): Promise<Profile> {
  // userId comes from the URL. Encoded, so a value like "../auth/me" stays
  // one path segment instead of reaching another API route.
  const res = await api.get<ApiSuccess<Profile>>(
    `/users/${encodeURIComponent(userId)}`,
    { headers: await authHeaders() },
  );

  return res.data.data;
}

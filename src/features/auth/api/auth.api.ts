import 'server-only';

import { api, type ApiSuccess } from '@/lib/api';
import type { User } from '../types';

export interface RegisterUserInput {
  email: string;
  password: string;
}

// Throws ApiError on failure.
export async function registerUser({
  email,
  password,
}: RegisterUserInput): Promise<User> {
  // Pick the fields explicitly so nothing extra (e.g. confirmPassword) is sent.
  const res = await api.post<ApiSuccess<User>>('/auth/register', {
    email,
    password,
  });

  return res.data.data;
}

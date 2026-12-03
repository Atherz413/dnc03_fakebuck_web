import 'server-only';

import { redirect } from 'next/navigation';
import { ApiError } from './api';

// Apart from session.ts, which api.ts imports for the token: importing
// ApiError there would make the two modules import each other.

// A Route Handler that deletes the cookie, then goes to /login. Pages can't
// delete cookies, and /login with the cookie still set bounces back to /.
export const SESSION_EXPIRED_PATH = '/api/session/expired';

// For pages: the API rejected the token (expired, or its user is gone), so
// sign the user out instead of showing an error. Returns for any other error.
export function redirectIfUnauthenticated(error: unknown): void {
  if (error instanceof ApiError && error.code === 'UNAUTHENTICATED') {
    redirect(SESSION_EXPIRED_PATH);
  }
}

import { NextResponse, type NextRequest } from 'next/server';
import { getMe } from '@/features/auth/api/auth.api';
import { ApiError } from '@/lib/api';
import { clearAccessToken } from '@/lib/session';

// Pages send the user here (redirectIfUnauthenticated) when the API rejects
// their token. Only a Route Handler or Server Action can delete the cookie;
// with it gone, the proxy lets /login through.
export async function GET(request: NextRequest) {
  // Any site can link here, so ask the API first and delete only a token it
  // rejects: otherwise this URL would sign anyone out (logout CSRF).
  try {
    await getMe();
  } catch (error) {
    if (error instanceof ApiError && error.code === 'UNAUTHENTICATED') {
      await clearAccessToken();
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // The token still works, or the API couldn't tell (e.g. it is down): keep
  // the session.
  return NextResponse.redirect(new URL('/', request.url));
}

import { NextResponse, type NextRequest } from 'next/server';
import { clearAccessToken } from '@/lib/session';

// Pages send the user here (redirectIfUnauthenticated) when the API rejects
// their token. Only a Route Handler or Server Action can delete the cookie;
// with it gone, the proxy lets /login through.
export async function GET(request: NextRequest) {
  await clearAccessToken();

  return NextResponse.redirect(new URL('/login', request.url));
}

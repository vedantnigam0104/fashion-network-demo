import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { API_DOMAIN } from '../../../packages/api/src/env';
import { cookies } from 'next/headers';

export async function middleware(request: NextRequest) {
  const cookieStore = await cookies();
  const url = request.nextUrl;

  if (url.pathname === '/home') {
    const tokenFromQuery = url.searchParams.get('token');

    if (tokenFromQuery) {
      cookieStore.set('access_token', tokenFromQuery);
    }

    if (tokenFromQuery) {
      try {
        const res = await fetch(`${API_DOMAIN}users/username`, {
          headers: {
            Authorization: `Bearer ${tokenFromQuery}`,
          },
          cache: 'no-store',
        });
        if (res.ok) {
          const data = await res.json();
          const tempUserToken = { ...data, token: tokenFromQuery };
          cookieStore.set(
            'access_token',
            tokenFromQuery || tempUserToken.token,
          );

          cookieStore.set('UserToken', JSON.stringify(tempUserToken));
        } else {
          console.error('Failed to fetch user info from token', res);
        }
      } catch (err) {
        console.error('Error fetching user info:', err);
      }
    }

    const hasAccessToken = request.cookies.get('access_token');
    // Demo login (and real login, via auth-context's loginUser) sets
    // 'UserToken' — this middleware previously only recognized
    // 'access_token', so it silently redirected every demo-login
    // attempt straight back to '/' before the page ever rendered.
    const hasUserToken = request.cookies.get('UserToken');

    if ((!hasAccessToken || !hasAccessToken.value) && (!hasUserToken || !hasUserToken.value)) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

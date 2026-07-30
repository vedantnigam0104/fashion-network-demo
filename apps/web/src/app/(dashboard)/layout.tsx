import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { API_DOMAIN } from '../../../../../packages/api/src/env';
import DashboardClientLayout from './_layout';
import { authenticatedNavLinks as links } from '@/src/lib/navLinks';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();

  const userTokenCookie = cookieStore.get('UserToken');
  const accessTokenCookie = cookieStore.get('access_token');

  const userTokenRaw = userTokenCookie ? userTokenCookie.value : undefined;
  const accessToken = accessTokenCookie ? accessTokenCookie.value : undefined;

  let userToken: any = null;
  if (userTokenRaw) {
    try {
      userToken = JSON.parse(userTokenRaw);
    } catch {
      userToken = { token: userTokenRaw };
    }
  }
  if (!userToken && accessToken) {
    userToken = { token: accessToken };
  }

  if (userToken && userToken.token && !userToken.id) {
    try {
      const res = await fetch(`${API_DOMAIN}users/username`, {
        headers: {
          Authorization: `Bearer ${userToken.token}`,
        },
        cache: 'no-store',
      });
      if (res.ok) {
        const data = await res.json();
        const tempUserToken = { ...data, token: userToken.token };
        userToken = tempUserToken;
      } else {
        console.error('Failed to fetch user info from token', res);
      }
    } catch (err) {
      console.error('Error fetching user info:', err);
    }
  }

  if (!userToken) {
    console.log('No user token found');
    redirect('/');
  }

  return (
    <DashboardClientLayout userToken={userToken} links={links}>
      {children}
    </DashboardClientLayout>
  );
}

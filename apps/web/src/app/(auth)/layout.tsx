import { cookies, headers } from 'next/headers';
import SiteNavbar from '@/src/components/home/SiteNavbar';
import ThemeToggle from '@/src/components/ThemeToggle';

/**
 * Resolves the real session server-side (same cookie the dashboard
 * layout checks) so pages under this public route group — the landing
 * page, /business, /castings — can show the exact same
 * AuthenticatedNavbar as the dashboard when the visitor is logged in,
 * not just a logged-out navbar with one button swapped.
 */
export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerList = (await headers()).get('referer');
  const isUserRegistrationPath = headerList?.includes('user-registration');

  const cookieStore = await cookies();
  const userTokenCookie = cookieStore.get('UserToken');
  let userToken: any = null;
  if (userTokenCookie?.value) {
    try {
      userToken = JSON.parse(userTokenCookie.value);
    } catch {
      userToken = null;
    }
  }

  return (
    <section
      className={
        userToken
          ? 'min-h-screen w-full bg-[#F0F2F5] pt-16 dark:bg-[#18191A] md:pt-[72px]'
          : 'min-h-screen w-full'
      }>
      {!isUserRegistrationPath && <SiteNavbar userToken={userToken} />}
      <ThemeToggle />

      {children}
    </section>
  );
}

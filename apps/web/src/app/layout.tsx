import Toaster from '@shared/ui/Toast';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { headers } from 'next/headers';
import { type ReactNode } from 'react';
import ConditionalFooter from '../components/layout/ConditionalFooter';
import '../i18n';
import '../styles/globals.css';
import Providers from './providers';

export function generateMetadata(): Metadata {
  return {
    title: {
      default:
        'Trendsapio - Showcase Your Fashion Intelligence Across The Globe',
      template: '%s | Next.Js Turbo Boilerplate',
    },
    icons: {
      shortcut: '/favicon-32x32.png',
    },
  };
}

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
// Editorial serif accent — used sparingly for hero headlines and premium
// callouts, matching the design language being adopted from Project A
// (ThreadWire): Inter for everything, Playfair Display italic for the
// one accented word/phrase per hero.
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  style: ['italic', 'normal'],
});

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const headerList = (await headers()).get('referer');
  const isMessagesPage = headerList?.includes('messenger');
  const isUserRegistrationPage = headerList?.includes('user-registration');

  return (
    <html className={`${inter.className} ${inter.variable} ${playfair.variable}`}>
      <body>
        <Providers>
          <main className="flex min-h-screen w-full flex-col items-center overflow-y-hidden bg-background">
            {children}
          </main>
          <Toaster />
          {!isMessagesPage && !isUserRegistrationPage && <ConditionalFooter />}
        </Providers>
      </body>
    </html>
  );
}

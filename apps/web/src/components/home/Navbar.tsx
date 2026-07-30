'use client';

import TrendsapioFullLogo from '@/src/assets/svg/TrendsapioFullLogo';
import TrendsapioLogo from '@/src/assets/svg/TrendsapioLogo';
import { Button } from '@shared/ui/Button';
import { type AuthDialog } from '@shared/ui/constants/types';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import DemoAuthModal from '../landing/DemoAuthModal';
import { getCookie } from '@/src/context/cookieUtils';

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  // Dialog state management
  const [authDialog, setAuthDialog] = useState<AuthDialog | null>(null);
  // Checks the same 'UserToken' cookie the server-side (auth) layout
  // checks to decide which navbar to render — was previously checking
  // a separate localStorage flag (demoAuthService.isDemoMode()), which
  // could disagree with the real session and show "Go to Dashboard"
  // even for a genuinely logged-out visitor.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  useEffect(() => {
    setIsLoggedIn(Boolean(getCookie('UserToken')));
  }, []);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setDropdownOpen(false), 200); // 200ms delay
  };

  return (
    <header className="bg-background px-[50px] py-[20px] md:px-[50px]">
      <nav className="flex items-center justify-between">
        {/* Logo and Navigation Links */}
        <div className="flex items-center">
          {/* Logo */}
          <h1 className="mb-0 flex items-center">
            {/* Show TrendsapioLogo for screens less than 1025px */}
            <div
              className="block lg:hidden"
              onClick={() => (window.location.href = '/')}>
              <TrendsapioLogo />
            </div>
            {/* Show TrendsapioFullLogo for screens 1025px and above */}
            <div
              className="hidden invert dark:invert-0 lg:block"
              onClick={() => (window.location.href = '/')}>
              <TrendsapioFullLogo />
            </div>
          </h1>

          {/* Navigation Links - Beside Logo */}
          <div className="mb-1 ml-10 hidden font-helveticaNeue text-[14px] font-medium text-foreground md:flex">
            {/* Castings Link */}
            <div className="group relative mr-9 cursor-pointer leading-6">
              <Link
                href="/castings"
                className="inline-block before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:bg-red-500 before:transition-all before:duration-300 group-hover:before:w-full dark:text-white">
                Castings
              </Link>
            </div>
            {/*
              Previously: 'Events' and 'Business' both linked to `href="#"`
              (dead links). Fashion Week and Marketplace were missing
              entirely. Matches Angular's real header.component.html exactly:
              Events/Fashion Week/Marketplace are external links out to
              trendsap.io (Angular's own marketing site, not part of this
              app), while Business is a real internal route.
            */}
            {[
              { label: 'Events', href: 'https://trendsap.io/events/', external: true },
              { label: 'Fashion Week', href: 'https://trendsap.io/fashion-week/', external: true },
              { label: 'Marketplace', href: 'https://trendsap.io/marketplace/', external: true },
              { label: 'Business', href: '/business', external: false },
            ].map((item) => (
              <div
                key={item.label}
                className="group relative mr-9 cursor-pointer leading-6">
                <Link
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="inline-block before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:bg-red-500 before:transition-all before:duration-300 group-hover:before:w-full dark:text-white">
                  {item.label}
                </Link>
              </div>
            ))}

            {/* Dropdown group */}
            <div
              className="group relative mr-9 cursor-pointer leading-6"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}>
              <Link
                href="#"
                className="relative inline-flex items-center before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:bg-red-500 before:transition-all before:duration-300 group-hover:before:w-full dark:text-white">
                <span>About</span>
                <ChevronDown size={16} className="ml-1" />
              </Link>

              {/* Dropdown menu */}
              {dropdownOpen && (
                <div className="absolute left-0 z-50 mt-2 w-[200px] rounded-md bg-white !p-5 shadow-md dark:bg-[#242526] dark:text-white">
                  {[
                    { label: 'About Us', href: '/about-us' },
                    { label: 'How it works', href: '/how-it-works' },
                    { label: 'Magazine', href: '/magazine' },
                    { label: 'Media Coverage', href: '/stories' },
                  ].map((item) => (
                    <div key={item.label} className="nav-underline rounded-md">
                      <Link
                        href={item.href}
                        className="block px-3 py-2 dark:text-white">
                        {item.label}
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {authDialog === 'register' && (
          <DemoAuthModal
            open
            mode="signup"
            onClose={() => setAuthDialog(null)}
            onSwitchMode={(m) => setAuthDialog(m === 'signup' ? 'register' : 'login')}
          />
        )}

        {authDialog === 'login' && (
          <DemoAuthModal
            open
            mode="login"
            onClose={() => setAuthDialog(null)}
            onSwitchMode={(m) => setAuthDialog(m === 'signup' ? 'register' : 'login')}
          />
        )}

        {/* CTA Buttons */}
        <div className="flex">
          {isLoggedIn ? (
            <Link href="/home">
              <Button height="38px">Go to Dashboard</Button>
            </Link>
          ) : (
            <>
              <Button onClick={() => setAuthDialog('register')} height="38px">
                Join Now
              </Button>
              <Button
                onClick={() => {
                  setAuthDialog('login');
                }}
                variant="secondary"
                className="ml-3"
                height="38px">
                Log In
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

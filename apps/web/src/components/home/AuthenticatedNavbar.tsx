'use client';

/**
 * Fully redesigned to match Project A's (ThreadWire) authenticated
 * navbar exactly: floating white/95 backdrop-blur bar (was a cramped
 * 50px bar with a harsh drop shadow before), rounded-full nav pills
 * with hover states, icon buttons in a consistent circular style, and
 * the profile trigger as a bordered pill with avatar + chevron instead
 * of a bare initial circle. "Log Out" moved into the profile dropdown
 * (matches ThreadWire's Sign Out placement) instead of floating as its
 * own separate button. Locker added to the nav links per request.
 *
 * All existing functionality preserved: Create menu, Invite, Search,
 * Messages, mock Notifications, and the existing UserMenu dropdown
 * (Saved Items / Feedback / Dark Mode / Settings / Create Business
 * Portal) — only the outer chrome and spacing changed.
 */

import {
  Dispatch,
  type FC,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from 'react';
import TrendsapioFullLogo from '@/src/assets/svg/TrendsapioFullLogo';
import TrendsapioFullDark from '@/src/assets/svg/TrendsapioFullDark';
import { Bell, ChevronDown, LogOut, MessageSquare, Plus, Search, UserPlus } from 'lucide-react';
import Link from 'next/link';
import Cookies from 'js-cookie';
import UserMenu from '@/src/components/home/UserProfileModal';
import CreateMenuModal from './Modal/CreateMenuModal';
import InviteOtherModal from './Modal/InviteOtherModal';
import SearchBox from './Searchbox';
import { toast } from 'sonner';
import PostCollabModal from '@/src/components/collaborations/PostCollabModal';
import { collabMockService } from '@/src/services/eventsCollabsNetworkService';
import DemoNotificationsPanel, {
  useDemoNotifications,
} from '../dashboard-demo/DemoNotificationsPanel';
import { demoAuthService } from '@/src/services/demoAuthService';

interface AuthenticatedNavbarProps {
  userToken: {
    success: boolean;
    result: {
      accessToken: string;
      tokenType: string;
      userId: string;
      id: number;
      verificationRequired: boolean;
      otpSent: boolean;
      isBusinessAccount: boolean;
    };
  };
  links: Record<string, any>[];
  createOpen: boolean;
  setCreateOpen: Dispatch<SetStateAction<boolean>>;
}

const AuthenticatedNavbar: FC<AuthenticatedNavbarProps> = ({
  userToken,
  links,
  createOpen,
  setCreateOpen,
}) => {
  // Mock data -- no backend. Matches the same "Alex Morgan" identity
  // used across Settings/My Profile.
  const isLoading = false;
  const data = { result: { firstName: 'Alex', lastName: 'Morgan', profileImageUrl: '/images/about-us/about-us-2.jpg' } };
  const associatesData: any[] = [];
  const demoNotifs = useDemoNotifications();
  const unreadNotificationCount = demoNotifs.unreadCount;

  const menuRef = useRef<HTMLDivElement | null>(null);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [collabModalOpen, setCollabModalOpen] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(false);
  useEffect(() => {
    const savedTheme =
      typeof window !== 'undefined' ? localStorage.getItem('theme') : null;
    let shouldDark: boolean;
    if (savedTheme) {
      shouldDark = savedTheme === 'dark';
    } else {
      shouldDark = false;
      if (typeof window !== 'undefined') {
        localStorage.setItem('theme', 'light');
      }
    }
    setIsDark(shouldDark);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', shouldDark);
    }
  }, []);

  const toggleDark = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', next);
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem('theme', next ? 'dark' : 'light');
      }
      return next;
    });
  };

  useEffect(() => {
    const onClickAway = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickAway);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClickAway);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  useEffect(() => {
    if (userToken.result.accessToken) {
      Cookies.set('access_token', userToken.result.accessToken);
    }
  }, [userToken.result.accessToken]);

  const handleMenuClose = (isBusinessAccount?: boolean) => {
    if (isBusinessAccount !== undefined) {
      if (isBusinessAccount) {
        localStorage.setItem('isBusinessView', '1');
      } else {
        localStorage.removeItem('isBusinessView');
      }
    }
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    Cookies.remove('UserToken');
    Cookies.remove('access_token');
    demoAuthService.exitDemoMode();
    window.location.href = '/';
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/95">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6">
        <nav className="flex h-16 items-center gap-3 md:h-[72px] md:gap-5">
          {/* Logo + nav pills */}
          <div className="flex min-w-0 flex-1 shrink items-center gap-2">
            <Link href="/" className="flex shrink-0 items-center" aria-label="THREADWIRE home">
              <span className="block lg:hidden">
                <TrendsapioFullLogo />
              </span>
              <span className="hidden invert dark:invert-0 lg:block">
                <TrendsapioFullDark />
              </span>
            </Link>

            {!showMobileSearch && (
              <div
                className="ml-2 hidden min-w-0 items-center gap-x-0.5 lg:flex"
                aria-label="Main navigation">
                {links.map((item) => (
                  <Link
                    key={item.name}
                    href={item.path}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white xl:px-3 xl:text-sm">
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {showMobileSearch && (
            <div className="min-w-0 flex-1">
              <SearchBox
                defaultType="ALL"
                showMobileSearch={showMobileSearch}
                setShowMobileSearch={setShowMobileSearch}
                openSearch={openSearch}
                setOpenSearch={setOpenSearch}
                isMessengerPath={false}
              />
            </div>
          )}

          {/* Right actions */}
          {!showMobileSearch && (
            <div className="flex shrink-0 items-center gap-1 md:gap-1.5">
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="hidden items-center gap-1.5 rounded-full bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-[#c4a030] lg:flex">
                <Plus size={16} /> Create
              </button>

              <button
                type="button"
                aria-label="Invite user"
                onClick={() => setInviteOpen(true)}
                className="hidden rounded-full p-2.5 text-neutral-600 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800 sm:flex">
                <UserPlus size={19} />
              </button>

              <button
                type="button"
                aria-label="Search"
                onClick={() => setShowMobileSearch(true)}
                className="rounded-full p-2.5 text-neutral-600 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800">
                <Search size={19} />
              </button>

              <Link
                href="/messenger/messenger-dashboard"
                aria-label="Messages"
                className="rounded-full p-2.5 text-neutral-600 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800">
                <MessageSquare size={19} />
              </Link>

              <div className="relative">
                <button
                  type="button"
                  aria-label="Notifications"
                  onClick={() => setShowNotifications((v) => !v)}
                  className="relative rounded-full p-2.5 text-neutral-600 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800">
                  <Bell size={19} />
                  {unreadNotificationCount > 0 && (
                    <span className="absolute right-1 top-1 flex h-2 w-2 items-center justify-center rounded-full bg-[#D4AF37]" />
                  )}
                </button>
                {showNotifications && (
                  <DemoNotificationsPanel
                    notifications={demoNotifs.notifications}
                    setNotifications={demoNotifs.setNotifications}
                    onClose={() => setShowNotifications(false)}
                  />
                )}
              </div>

              {/* Profile trigger — bordered pill with avatar + chevron */}
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen((v) => !v)}
                  className="flex items-center gap-1.5 rounded-full border border-neutral-200 py-1 pl-1 pr-2.5 transition-colors hover:border-neutral-400 dark:border-neutral-700 dark:hover:border-neutral-500"
                  aria-haspopup="menu"
                  aria-expanded={isMenuOpen}
                  aria-label="Open user menu">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white dark:bg-white dark:text-neutral-900">
                    {!isLoading && data?.result.firstName.charAt(0)}
                  </span>
                  <ChevronDown size={14} className="text-neutral-400" />
                </button>
                {isMenuOpen && (
                  <div className="absolute right-0 top-full z-[101] mt-2">
                    <UserMenu
                      onClose={handleMenuClose}
                      isDark={isDark}
                      toggleDark={toggleDark}
                      primaryName={!isLoading ? data?.result.firstName : undefined}
                      associatesData={associatesData}
                      onLogout={handleLogout}
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </nav>
      </div>

      {createOpen && (
        <CreateMenuModal
          open={createOpen}
          onOpenChange={setCreateOpen}
          onSelect={(opt: any) => {
            if (opt === 'collab') {
              setCollabModalOpen(true);
            }
          }}
        />
      )}
      {collabModalOpen && (
        <PostCollabModal
          onClose={() => setCollabModalOpen(false)}
          onSubmit={(collab) => {
            collabMockService.publishCollab(collab);
            setCollabModalOpen(false);
            toast('Collaboration posted');
          }}
        />
      )}
      {inviteOpen && (
        <InviteOtherModal
          open={inviteOpen}
          onOpenChange={setInviteOpen}
          onSend={(emails: any) => {
            console.log('invite emails:', emails);
          }}
        />
      )}
    </header>
  );
};

export default AuthenticatedNavbar;
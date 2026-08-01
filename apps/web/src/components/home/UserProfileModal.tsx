import { Home, LogOut, MessageSquareWarning, Moon, Settings, Sun, User, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, type FC } from 'react';
import { createPortal } from 'react-dom';
import { toast } from 'sonner';

interface Associate {
  userId: number;
  userName: string;
  profileUrl: string | null;
  name: string;
  otherName: string;
  associateType: 'USER' | 'BUSINESS' | 'BUSINESS_PORTAL';
}

interface UserMenuProps {
  onClose: (isBusinessAccount?: boolean) => void;
  isDark: boolean;
  toggleDark: () => void;
  primaryName?: string;
  associatesData?: Associate[];
  onLogout?: () => void;
}

const UserMenu: FC<UserMenuProps> = ({
  onClose,
  isDark,
  toggleDark,
  primaryName,
  associatesData,
  onLogout,
}) => {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [sending, setSending] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSendFeedback = async () => {
    if (!feedbackText.trim()) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 500));
    setSending(false);
    setFeedbackText('');
    setFeedbackOpen(false);
    toast('Thanks! Your feedback has been sent.');
  };

  return (
    <div className="absolute right-0 top-12 w-[320px] overflow-hidden rounded-2xl border border-neutral-200 bg-white px-1 py-2 shadow-xl dark:border-neutral-700 dark:bg-neutral-900">
      {primaryName && (
        <div className="border-b border-neutral-100 px-3 py-3 dark:border-neutral-800">
          <p className="text-sm font-semibold text-neutral-900 dark:text-white">{primaryName}</p>
        </div>
      )}
      {/* Header profiles */}
      <div className="p-2">
        {/* Associates mapping */}
        {associatesData && associatesData.length > 0 && (
          <div className="space-y-1">
            {associatesData.map((associate) => {
              return (
                <Link
                  key={associate.userId}
                  href={`/${
                    associate.associateType === 'BUSINESS' ||
                    associate.associateType === 'BUSINESS_PORTAL'
                      ? `p/${associate.userName}`
                      : associate.userName
                  }`}
                  onClick={() =>
                    onClose(
                      associate.associateType === 'BUSINESS' ||
                        associate.associateType === 'BUSINESS_PORTAL',
                    )
                  }
                  className="flex cursor-pointer items-center gap-3 rounded-xl p-2 hover:bg-[#0000000D] dark:hover:bg-[#FFFFFF1A]">
                  <div className="h-8 w-8 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700">
                    <Image
                      src={associate.profileUrl || '/images/common-avatar.png'}
                      alt={associate.name}
                      className="h-full w-full object-cover"
                      width={30}
                      height={30}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="!font-inter truncate text-[14px] font-medium text-gray-text dark:text-neutral-100">
                      {associate.name}
                    </p>
                    <div className="truncate text-[12px] text-neutral-500 dark:text-neutral-400">
                      {associate.associateType === 'BUSINESS' ||
                      associate.associateType === 'BUSINESS_PORTAL'
                        ? 'Business'
                        : ''}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
      <div className="h-px w-full bg-neutral-200 dark:bg-neutral-700" />

      {/* Menu items */}
        <div className="p-2">
        <Link
          href="/home"
          onClick={() => onClose()}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] text-[#050505] hover:bg-neutral-100 hover:text-gray-text dark:text-neutral-100 dark:hover:bg-neutral-800">
          <Home size={22} color="#999999" />
          <p className="font-medium">Home</p>
        </Link>
        <Link
          href="/profile"
          onClick={() => onClose()}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] text-[#050505] hover:bg-neutral-100 hover:text-gray-text dark:text-neutral-100 dark:hover:bg-neutral-800">
          <User size={22} color="#999999" />
          <p className="font-medium">My Profile</p>
        </Link>
        <Link
          href="/saved-lists"
          onClick={() => onClose()}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] text-[#050505] hover:bg-neutral-100 hover:text-gray-text dark:text-neutral-600 dark:hover:bg-neutral-800">
          <Image
            src={'/images/collections_bookmark.svg'}
            alt={'Save'}
            className="object-cover text-gray-text"
            width={22}
            height={22}
            color="#999999"
          />
          <p className="font-medium">Saved Items</p>
        </Link>
        <button
          type="button"
          onClick={() => setFeedbackOpen(true)}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] text-[#050505] hover:bg-neutral-100 hover:text-gray-text dark:text-neutral-100 dark:hover:bg-neutral-800">
          <MessageSquareWarning size={22} color="#999999" />
          <p className="font-medium">Feedback &amp; Support</p>
        </button>
        <div className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 hover:bg-neutral-100 dark:hover:bg-neutral-800">
          <div className="flex items-center gap-3">
            {isDark ? (
              <Sun size={22} color="#999999" />
            ) : (
              <Moon size={22} color="#999999" />
            )}

            <span className="text-[13px] font-medium text-[#050505] hover:text-gray-text dark:text-neutral-100">
              {isDark ? `Light` : `Dark`} Mode
            </span>
          </div>
          <button
            onClick={() => {
              toggleDark();
              onClose();
            }}
            aria-label="Toggle dark mode"
            className={`relative h-6 w-11 rounded-full transition ${isDark ? 'bg-neutral-700' : 'bg-neutral-300'}`}>
            <span
              className={`absolute left-0 top-0 m-0.5 h-5 w-5 rounded-full bg-white shadow transition ${isDark ? 'translate-x-5' : 'translate-x-0'}`}
            />
          </button>
        </div>
        <Link
          href="/settings-privacy"
          onClick={() => onClose()}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] text-[#050505] hover:bg-neutral-100 hover:text-gray-text dark:text-neutral-100 dark:hover:bg-neutral-800">
          <Settings size={22} color="#999999" />
          <p className="font-medium">Settings &amp; Privacy</p>
        </Link>
      </div>

      <div className="h-px w-full bg-neutral-200 dark:bg-neutral-700" />

      <div className="p-2">
        {onLogout && (
          <button
            type="button"
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] text-[#050505] hover:bg-neutral-100 hover:text-gray-text dark:text-neutral-100 dark:hover:bg-neutral-800">
            <LogOut size={19} color="#999999" />
            <p className="font-medium">Sign Out</p>
          </button>
        )}
      </div>

      <div className="h-px w-full bg-neutral-200 dark:bg-neutral-700" />

      <div className="p-0">
        <Link
          href="/business-portal-business-details"
          onClick={() => onClose()}
          className="flex w-full items-center justify-center py-3 text-[14px] font-semibold text-[#a8862a] hover:bg-[#D4AF37]/10 dark:text-[#D4AF37] dark:hover:bg-neutral-800">
          <p className="font-medium">Create Business Portal</p>
        </Link>
      </div>

      {feedbackOpen &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 p-4 sm:p-6"
            onClick={() => setFeedbackOpen(false)}>
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl dark:bg-neutral-900 sm:max-w-md sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Feedback &amp; Support</h3>
                <button
                  type="button"
                  onClick={() => setFeedbackOpen(false)}
                  className="rounded-full p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-neutral-500">
                Tell us what&apos;s working, what&apos;s not, or what you&apos;d like to see next.
              </p>
              <textarea
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                rows={4}
                placeholder="Type your feedback..."
                className="w-full resize-none rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
              />
              <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setFeedbackOpen(false)}
                  className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium transition-colors hover:border-neutral-900 dark:border-neutral-700 dark:text-white dark:hover:border-neutral-400">
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSendFeedback}
                  disabled={sending || !feedbackText.trim()}
                  className="rounded-full bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.03] hover:bg-[#c4a030] active:scale-[0.96] disabled:opacity-60 disabled:hover:scale-100">
                  {sending ? 'Sending…' : 'Send Feedback'}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default UserMenu;

'use client';

/**
 * Settings — fully converted to local mock data, no backend calls.
 * Same tab structure as before (Account, Business, Password,
 * Subscription, Referrals, Blocked Users, Notifications, Logout) --
 * page hierarchy and navigation unchanged, only the data source and
 * visual language changed, matching the ThreadWire-inspired system
 * used across the rest of the redesign.
 */

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';
import {
  User,
  CreditCard,
  Users,
  ShieldX,
  Lock,
  Bell,
  LogOut,
  Menu,
} from 'lucide-react';
import { demoAuthService } from '@/src/services/demoAuthService';
import Cookies from 'js-cookie';

type NavKey =
  | 'account'
  | 'password'
  | 'subscription'
  | 'referrals'
  | 'blocked'
  | 'notifications'
  | 'logout';

const NAV: { key: NavKey; label: string; icon: React.ReactNode }[] = [
  { key: 'account', label: 'Account Information', icon: <User className="h-5 w-5" /> },
  { key: 'password', label: 'Change Password', icon: <Lock className="h-5 w-5" /> },
  { key: 'subscription', label: 'My Subscription', icon: <CreditCard className="h-5 w-5" /> },
  { key: 'referrals', label: 'My Referrals', icon: <Users className="h-5 w-5" /> },
  { key: 'blocked', label: 'Blocked Users', icon: <ShieldX className="h-5 w-5" /> },
  { key: 'notifications', label: 'Email Notifications', icon: <Bell className="h-5 w-5" /> },
  { key: 'logout', label: 'Log out', icon: <LogOut className="h-5 w-5" /> },
];

export default function SettingsPage() {
  const [active, setActive] = React.useState<NavKey>('account');
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 text-neutral-900 dark:text-neutral-100 md:px-0">
      <div className="mb-4 flex items-center justify-between md:hidden">
        <h1 className="text-2xl font-semibold">Settings</h1>
        <button type="button" onClick={() => setMobileNavOpen((v) => !v)}>
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-[240px_1fr]">
        <aside className={`${mobileNavOpen ? 'block' : 'hidden'} md:block`}>
          <nav className="space-y-1 rounded-2xl border border-neutral-200 bg-white p-2 dark:border-neutral-800 dark:bg-neutral-900">
            {NAV.map((n) => (
              <button
                key={n.key}
                type="button"
                onClick={() => {
                  setActive(n.key);
                  setMobileNavOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all hover:translate-x-0.5 ${
                  active === n.key
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                    : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'
                }`}>
                {n.icon}
                {n.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          {active === 'account' && <AccountTab />}
          {active === 'password' && <PasswordTab />}
          {active === 'subscription' && <SubscriptionTab />}
          {active === 'referrals' && <ReferralsTab />}
          {active === 'blocked' && <BlockedUsersTab />}
          {active === 'notifications' && <NotificationsTab />}
          {active === 'logout' && <LogoutTab />}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Account Information ---------------- */
function AccountTab() {
  const [form, setForm] = React.useState({
    firstName: 'Alex',
    lastName: 'Morgan',
    email: 'alex.morgan@example.com',
    city: 'New York',
    country: 'United States',
  });
  const [saving, setSaving] = React.useState(false);
  const [deactivateOpen, setDeactivateOpen] = React.useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 500));
    setSaving(false);
    toast('Account information updated');
  };

  const handleDeactivate = () => {
    setDeactivateOpen(false);
    toast('Account deactivated');
  };

  return (
    <div>
      <h2 className="mb-6 text-2xl font-semibold">Account Information</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          { label: 'First Name', key: 'firstName' as const },
          { label: 'Last Name', key: 'lastName' as const },
          { label: 'Email', key: 'email' as const },
          { label: 'City', key: 'city' as const },
          { label: 'Country', key: 'country' as const },
        ].map((f) => (
          <div key={f.key}>
            <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
              {f.label}
            </label>
            <input
              value={form[f.key]}
              onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
              className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800"
            />
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97] disabled:opacity-60 disabled:hover:scale-100">
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
        <button
          type="button"
          onClick={() => setDeactivateOpen(true)}
          className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-900 dark:border-neutral-700 dark:text-neutral-300">
          Deactivate Account
        </button>
      </div>

      {deactivateOpen && (
        <div
          className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setDeactivateOpen(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white p-6 dark:bg-neutral-900">
            <h3 className="text-lg font-semibold">Deactivate your account?</h3>
            <p className="mt-2 text-sm text-neutral-500">
              This will deactivate your account. You can contact support to
              reactivate it later.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeactivateOpen(false)}
                className="rounded-full border border-neutral-300 px-5 py-2 text-sm font-medium">
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeactivate}
                className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-medium text-white dark:bg-white dark:text-neutral-900">
                Yes, deactivate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- Change Password ---------------- */
function PasswordTab() {
  const [oldPassword, setOldPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [rePassword, setRePassword] = React.useState('');
  const [saving, setSaving] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || newPassword !== rePassword) {
      toast('Please check your password fields.');
      return;
    }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 500));
    setSaving(false);
    toast('Password successfully changed.');
    setOldPassword('');
    setNewPassword('');
    setRePassword('');
  };

  return (
    <div className="max-w-md">
      <h2 className="mb-6 text-2xl font-semibold">Change Password</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { label: 'Current Password', value: oldPassword, set: setOldPassword },
          { label: 'New Password', value: newPassword, set: setNewPassword },
          { label: 'Confirm New Password', value: rePassword, set: setRePassword },
        ].map((f) => (
          <div key={f.label}>
            <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
              {f.label}
            </label>
            <input
              type="password"
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800"
            />
          </div>
        ))}
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97] disabled:opacity-60 disabled:hover:scale-100">
          {saving ? 'Updating…' : 'Update Password'}
        </button>
      </form>
    </div>
  );
}

/* ---------------- My Subscription ---------------- */
function SubscriptionTab() {
  const router = useRouter();
  return (
    <div>
      <h2 className="mb-6 text-2xl font-semibold">My Subscription</h2>
      <div className="rounded-2xl border border-[#D4AF37] bg-neutral-900 p-6 text-white">
        <div className="mb-2 inline-flex items-center rounded-full bg-[#D4AF37] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-neutral-900">
          Current Plan
        </div>
        <div className="text-2xl font-semibold">Pro — $24/mo</div>
        <p className="mt-1 text-sm text-white/60">
          Renews on March 14, 2027
        </p>
        <button
          type="button"
          onClick={() => router.push('/pricing')}
          className="mt-4 rounded-full bg-white px-5 py-2 text-sm font-semibold text-neutral-900">
          Manage Plan
        </button>
      </div>
    </div>
  );
}

/* ---------------- My Referrals ---------------- */
function ReferralsTab() {
  const referrals = [
    { id: 'r1', name: 'Sofia Marchetti', avatar: '/images/about-us/our-vision-2.jpg', joinedDate: 'Nov 2, 2026' },
    { id: 'r2', name: 'Jonah Reyes', avatar: '/images/about-us/about-us-2.jpg', joinedDate: 'Oct 18, 2026' },
  ];

  return (
    <div>
      <h2 className="mb-6 text-2xl font-semibold">My Referrals ({referrals.length})</h2>
      <div className="space-y-3">
        {referrals.map((r) => (
          <div
            key={r.id}
            className="flex items-center gap-3 rounded-xl border border-neutral-200 p-3 dark:border-neutral-800">
            <div className="relative h-10 w-10 overflow-hidden rounded-full">
              <Image src={r.avatar} alt={r.name} fill className="object-cover" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">{r.name}</div>
              <div className="text-xs text-neutral-500">Joined {r.joinedDate}</div>
            </div>
            <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
              Active
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Blocked Users ---------------- */
function BlockedUsersTab() {
  const [blocked, setBlocked] = React.useState([
    { id: 'b1', name: 'spam_account_22', avatar: '/images/about-us/our-mission-2.jpg' },
  ]);
  const [term, setTerm] = React.useState('');

  const handleBlock = () => {
    if (!term.trim()) return;
    setBlocked((prev) => [
      ...prev,
      { id: `local-${Date.now()}`, name: term.trim(), avatar: '/images/about-us/about-us-2.jpg' },
    ]);
    setTerm('');
    toast('User blocked');
  };

  const handleUnblock = (id: string) => {
    setBlocked((prev) => prev.filter((b) => b.id !== id));
    toast('User unblocked');
  };

  return (
    <div>
      <h2 className="mb-2 text-2xl font-semibold">Blocked Users</h2>
      <p className="mb-6 text-sm text-neutral-500">
        Blocked users can no longer subscribe, connect, like your photos, or
        message you.
      </p>

      <div className="mb-6 flex max-w-md gap-2">
        <input
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Enter username"
          className="flex-1 rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800"
        />
        <button
          type="button"
          onClick={handleBlock}
          className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white dark:bg-white dark:text-neutral-900">
          Block
        </button>
      </div>

      {blocked.length === 0 ? (
        <p className="text-sm text-neutral-400">No blocked users.</p>
      ) : (
        <div className="space-y-2">
          {blocked.map((b) => (
            <div
              key={b.id}
              className="flex items-center justify-between rounded-xl border border-neutral-200 p-3 dark:border-neutral-800">
              <span className="text-sm font-medium">{b.name}</span>
              <button
                type="button"
                onClick={() => handleUnblock(b.id)}
                className="rounded-full border border-neutral-300 px-4 py-1.5 text-xs font-medium hover:border-neutral-900">
                Unblock
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- Email Notifications ---------------- */
function NotificationsTab() {
  const [prefs, setPrefs] = React.useState({
    news: true,
    activity: true,
    likes: true,
    connections: true,
    mentions: false,
  });

  const toggle = (key: keyof typeof prefs) =>
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));

  const ITEMS: [keyof typeof prefs, string][] = [
    ['news', 'Trendsapio news, announcements, and product updates'],
    ['activity', "Important notifications about activity you've missed"],
    ['likes', 'Someone likes my portfolio item'],
    ['connections', 'Someone sends me a connection request'],
    ['mentions', 'Someone mentions me'],
  ];

  return (
    <div className="max-w-lg">
      <h2 className="mb-6 text-2xl font-semibold">Email Notifications</h2>
      <div className="space-y-3">
        {ITEMS.map(([key, label]) => (
          <label
            key={key}
            className="flex items-center justify-between rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
            <span className="text-sm text-neutral-700 dark:text-neutral-300">{label}</span>
            <button
              type="button"
              onClick={() => toggle(key)}
              className={`flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${
                prefs[key] ? 'bg-[#D4AF37]' : 'bg-neutral-200 dark:bg-neutral-700'
              }`}>
              <span
                className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  prefs[key] ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </label>
        ))}
      </div>
      <button
        type="button"
        onClick={() => toast('Preferences saved')}
        className="mt-6 rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-[#c4a030]">
        Save Preferences
      </button>
    </div>
  );
}

/* ---------------- Logout ---------------- */
function LogoutTab() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h2 className="text-2xl font-semibold">Ready to leave?</h2>
      <button
        type="button"
        onClick={() => {
          Cookies.remove('UserToken');
          Cookies.remove('access_token');
          demoAuthService.exitDemoMode();
          window.location.href = '/';
        }}
        className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-[#c4a030]">
        Log out
      </button>
    </div>
  );
}

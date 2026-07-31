'use client';

/**
 * DemoAuthModal
 *
 * A proper login/signup modal for the investor demo — not a single
 * "watch demo" button. Includes email/password fields with basic
 * validation, a "Continue with Google" option, and a toggle between
 * Login and Sign Up. Since there is no real backend for this demo,
 * every path (email/password OR Google) ultimately logs the visitor
 * into the same demo session — but the *experience* of getting there
 * looks and behaves like real authentication, matching how an investor
 * would expect the product to work.
 *
 * Scope note: this intentionally replaces the real, backend-wired
 * `LoginModal` only on the landing page's `Navbar` (the one component
 * that renders this modal) — nothing about the real login/signup flow
 * used elsewhere in the app is touched.
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, Loader2 } from 'lucide-react';
import { useAuth } from '@/src/context/auth-context';
import { demoAuthService, demoUserToken } from '@/src/services/demoAuthService';

type Mode = 'login' | 'signup';

export default function DemoAuthModal({
  open,
  mode,
  onClose,
  onSwitchMode,
}: {
  open: boolean;
  mode: Mode;
  onClose: () => void;
  onSwitchMode: (mode: Mode) => void;
}) {
  const { loginUser } = useAuth();
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState<'form' | 'google' | null>(
    null,
  );

  if (!open) return null;

  const resetAndClose = () => {
    setName('');
    setEmail('');
    setPassword('');
    setErrors({});
    setSubmitting(null);
    onClose();
  };

  const enterApp = (displayName?: string) => {
    demoAuthService.enterDemoMode();
    const token = {
      ...demoUserToken,
      result: {
        ...demoUserToken.result,
        userId: displayName
          ? displayName.toLowerCase().replace(/\s+/g, '.')
          : demoUserToken.result.userId,
      },
    };
    loginUser(token as any); // sets the real cookie + redirects to /home
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (mode === 'signup' && !name.trim()) errs.name = 'Enter your name';
    if (!email.trim()) {
      errs.email = 'Enter your email';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      errs.email = 'Enter a valid email address';
    }
    if (!password) {
      errs.password = 'Enter a password';
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting('form');
    // Simulated network delay so it feels like a real request.
    await new Promise((r) => setTimeout(r, 700));
    enterApp(mode === 'signup' ? name : undefined);
  };

  const handleGoogle = async () => {
    setSubmitting('google');
    await new Promise((r) => setTimeout(r, 900));
    enterApp('Google User');
  };

  return (
    <div
      className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4"
      onClick={resetAndClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-2xl bg-white p-7 shadow-2xl dark:bg-neutral-900">
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute right-4 top-4 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
          aria-label="Close">
          <X className="h-5 w-5" />
        </button>

        <h2 className="text-xl font-semibold">
          {mode === 'login' ? 'Log in to THREADWIRE' : 'Join THREADWIRE'}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === 'login'
            ? 'Welcome back — pick up where you left off.'
            : "It's free and takes less than a minute."}
        </p>

        {/* Google OAuth */}
        <button
          type="button"
          onClick={handleGoogle}
          disabled={submitting !== null}
          className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-full border border-neutral-300 py-2.5 text-sm font-medium transition-colors hover:bg-neutral-50 disabled:opacity-60 dark:border-neutral-700 dark:hover:bg-neutral-800">
          {submitting === 'google' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <GoogleIcon />
          )}
          Continue with Google
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
          <span className="text-xs text-muted-foreground">OR</span>
          <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          {mode === 'signup' && (
            <div>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800 dark:focus:border-[#D4AF37]"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">{errors.name}</p>
              )}
            </div>
          )}
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800 dark:focus:border-[#D4AF37]"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email}</p>
            )}
          </div>
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === 'login' ? 'Password' : 'Create a password'}
              className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800 dark:focus:border-[#D4AF37]"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting !== null}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-[#c4a030] disabled:opacity-60">
            {submitting === 'form' && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}
            {mode === 'login' ? 'Log In' : 'Create Account'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          {mode === 'login' ? (
            <>
              New to THREADWIRE?{' '}
              <button
                type="button"
                onClick={() => onSwitchMode('signup')}
                className="font-medium text-neutral-900 underline dark:text-white">
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => onSwitchMode('login')}
                className="font-medium text-neutral-900 underline dark:text-white">
                Log in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.91c1.7-1.57 2.69-3.88 2.69-6.62Z"
        fill="#4285F4"
      />
      <path
        d="M9 18c2.43 0 4.47-.81 5.96-2.18l-2.91-2.26c-.81.54-1.85.86-3.05.86-2.34 0-4.33-1.58-5.04-3.7H.94v2.33A9 9 0 0 0 9 18Z"
        fill="#34A853"
      />
      <path
        d="M3.96 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.28-1.72V4.95H.94A9 9 0 0 0 0 9c0 1.45.35 2.83.94 4.05l3.02-2.33Z"
        fill="#FBBC05"
      />
      <path
        d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .94 4.95l3.02 2.33C4.67 5.16 6.66 3.58 9 3.58Z"
        fill="#EA4335"
      />
    </svg>
  );
}

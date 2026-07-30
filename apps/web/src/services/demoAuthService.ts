/**
 * demoAuthService.ts
 *
 * Lets investors enter the authenticated experience without a real
 * backend. Does NOT replace or modify the real login flow — it feeds
 * the same `AuthContext.loginUser()` used everywhere else in the app
 * with a fake-but-valid-shaped token, and stores a plain marker in
 * localStorage (`trendsapio_demo_mode`) so other parts of the app can
 * detect "demo mode" if needed later.
 */

const DEMO_FLAG_KEY = 'trendsapio_demo_mode';

export const demoUserToken = {
  success: true,
  result: {
    accessToken: 'demo-token',
    tokenType: 'Bearer',
    userId: 'demo.creator',
    id: 999001,
    verificationRequired: false,
    otpSent: false,
    isBusinessAccount: false,
  },
};

export const demoAuthService = {
  isDemoMode(): boolean {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(DEMO_FLAG_KEY) === '1';
  },
  enterDemoMode(): void {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(DEMO_FLAG_KEY, '1');
    window.localStorage.setItem('token', 'demo-token');
    // Also set 'access_token' as a real cookie directly (not just
    // localStorage) — the app's middleware.ts checks specifically for
    // this cookie on every request to /home and redirects to '/' if
    // it's missing, regardless of what auth-context's loginUser sets.
    // Belt-and-suspenders alongside the middleware fix itself.
    document.cookie = 'access_token=demo-token; path=/';
  },
  exitDemoMode(): void {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(DEMO_FLAG_KEY);
    window.localStorage.removeItem('token');
    document.cookie = 'access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  },
};

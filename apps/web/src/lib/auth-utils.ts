/**
 * Utility functions for authentication and user management
 */

export interface CurrentUser {
  id: number;
  userId: string;
  userName?: string;
}

/**
 * Get current logged-in user from UserToken cookie
 * Returns user info including id and userId for comparison with profiles
 */
export const getCurrentUserFromCookie = (): CurrentUser | null => {
  try {
    if (typeof document === 'undefined') return null;

    const match = document.cookie.match(
      new RegExp('(?:^|; )' + 'UserToken' + '=([^;]*)'),
    );

    if (!match) return null;

    const raw = match[1] ? decodeURIComponent(match[1]) : '';
    if (!raw) return null;

    let parsed: any;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return null;
    }

    // Extract user information from token structure
    const result = parsed?.result || parsed;

    const id = result?.id ?? null;
    const userId = result?.userId ?? result?.username ?? null;
    const userName = result?.userName ?? result?.username ?? userId;

    // Convert and validate id
    const numericId =
      typeof id === 'number'
        ? id
        : typeof id === 'string' && /^\d+$/.test(id)
          ? Number(id)
          : null;

    // Validate we have required fields
    if (!numericId || !userId) return null;

    return {
      id: numericId,
      userId: String(userId),
      userName: userName ? String(userName) : undefined,
    };
  } catch {
    return null;
  }
};

/**
 * Check if the current user is viewing their own profile
 * @param profileUserId - The userId of the profile being viewed
 * @returns true if current user is viewing their own profile
 */
export const getIsSelfViewing = (profileUserId?: string): boolean => {
  const currentUser = getCurrentUserFromCookie();

  if (!currentUser || !profileUserId) {
    return false;
  }

  // Compare userId (string comparison is most reliable)
  return currentUser.userId === profileUserId;
};

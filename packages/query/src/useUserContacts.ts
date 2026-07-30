import { ContactDto, getUserContacts } from '@shared/api';
import { useQuery } from '@tanstack/react-query';

const parseUserIdFromCookie = (cookieName = 'UserToken'): number | null => {
  try {
    if (typeof document === 'undefined') return null;
    const name = cookieName.replace(/([.*+?^${}()|[\]\\/+^])/g, '\\$1');
    const match = document.cookie.match(
      new RegExp('(?:^|; )' + name + '=([^;]*)'),
    );
    if (!match) return null;
    const raw = match[1] ? decodeURIComponent(match[1]) : '';
    // cookie contains a stringified object, we expect something like '{"result":{"id":478609,...},...}'
    let parsed: any;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return null;
    }
    const id = parsed?.result?.id ?? parsed?.id;
    if (typeof id === 'number') return id;
    if (typeof id === 'string') {
      const parsedId = parseInt(id, 10);
      return isNaN(parsedId) ? null : parsedId;
    }
    return null;
  } catch (e) {
    console.warn('parseUserIdFromCookie failed', e);
    return null;
  }
};

export const useUserContacts = () => {
  const userId = parseUserIdFromCookie();

  return useQuery<ContactDto[], Error>({
    queryKey: ['userContacts', userId],
    queryFn: async () => {
      if (!userId) throw new Error('No user id found in cookie');
      return await getUserContacts(userId);
    },
    enabled: !!userId,
    staleTime: 60_000,
    retry: 1,
  });
};

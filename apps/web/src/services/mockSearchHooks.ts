import { useCallback, useState } from 'react';
import type { User } from '@shared/api';

/**
 * Mock replacement for @shared/query's useSearchUsers -- the real hook
 * calls a live backend that doesn't exist here, which is why the
 * search box previously accepted typing but never showed results.
 * Matches the same {mutate, isPending} interface, searching the local
 * mock creator-profiles.json by name instead.
 */
export function useSearchUsers() {
  const [isPending, setIsPending] = useState(false);

  const mutate = useCallback(
    (
      variables: { query: { searchString: string; type?: string } },
      options?: { onSuccess?: (resp: { result: User[] }) => void },
    ) => {
      setIsPending(true);
      fetch('/assets/json/creator-profiles.json')
        .then((r) => r.json())
        .then((data: Record<string, any>) => {
          const q = variables.query.searchString.trim().toLowerCase();
          const matches = Object.values(data)
            .filter((p: any) => p.id !== 'demo-user' && p.name?.toLowerCase().includes(q))
            .slice(0, 8)
            .map((p: any): User => {
              const [firstName, ...rest] = String(p.name).split(' ');
              return {
                id: 0,
                userId: p.id,
                firstName: firstName ?? p.name,
                lastName: rest.join(' '),
                displayName: p.name,
                emailId: `${p.id}@example.com`,
                gender: '',
                pictureURL: p.avatar,
                joiningAs: p.title ? [p.title] : [],
              };
            });
          setIsPending(false);
          options?.onSuccess?.({ result: matches });
        })
        .catch(() => {
          setIsPending(false);
          options?.onSuccess?.({ result: [] });
        });
    },
    [],
  );

  return { mutate, isPending };
}
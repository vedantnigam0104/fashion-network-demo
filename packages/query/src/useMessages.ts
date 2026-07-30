import { getMessagesHistory, MessageDTO } from '@shared/api';
import { useQuery } from '@tanstack/react-query';

export const useMessagesHistory = (
  fromUserId?: number | null,
  toUserId?: number | null,
) => {
  return useQuery<MessageDTO[], Error>({
    queryKey: ['messagesHistory', fromUserId, toUserId],
    queryFn: async () => {
      if (!fromUserId || !toUserId)
        throw new Error('Missing ids for messages history');
      return getMessagesHistory(fromUserId, toUserId);
    },
    enabled: !!fromUserId && !!toUserId,
    staleTime: 30_000,
    retry: 1,
  });
};

import { ErrorResponse } from '@shared/api/src/axiosInstance';
import {
  blockUserApi,
  ConnectionStatusResponse,
  connectUserApi,
  getConnectionStatusApi,
  getSubscriptionStatusApi,
  subscribeToUserApi,
  SubscriptionStatusResponse,
  unblockUserApi,
  unsubscribeFromUserApi,
} from '@shared/api/src/user';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

// Hook to get subscription status for a user
export const useGetSubscriptionStatus = (userId: string | number) =>
  useQuery<SubscriptionStatusResponse, ErrorResponse>({
    queryKey: ['subscriptionStatus', userId],
    queryFn: () => getSubscriptionStatusApi(userId),
    enabled: !!userId,
  });

// Hook to subscribe to a user
export const useSubscribeToUser = () => {
  const queryClient = useQueryClient();

  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: subscribeToUserApi,
    onSuccess: (data, userId) => {
      // Invalidate and refetch subscription status
      queryClient.invalidateQueries({
        queryKey: ['subscriptionStatus', userId],
      });

      // You might also want to invalidate other related queries
      queryClient.invalidateQueries({
        queryKey: ['userData', userId],
      });
    },
  });
};

// Hook to unsubscribe from a user
export const useUnsubscribeFromUser = () => {
  const queryClient = useQueryClient();

  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: unsubscribeFromUserApi,
    onSuccess: (data, userId) => {
      // Invalidate and refetch subscription status
      queryClient.invalidateQueries({
        queryKey: ['subscriptionStatus', userId],
      });

      // You might also want to invalidate other related queries
      queryClient.invalidateQueries({
        queryKey: ['userData', userId],
      });
    },
  });
};

// Hook to get connection status for a user (includes block status)
export const useGetConnectionStatus = (userId: string | number) =>
  useQuery<ConnectionStatusResponse, ErrorResponse>({
    queryKey: ['connectionStatus', userId],
    queryFn: () => getConnectionStatusApi(userId),
    enabled: !!userId,
  });

// Hook to block a user
export const useBlockUser = () => {
  const queryClient = useQueryClient();

  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: blockUserApi,
    onSuccess: (data, userId) => {
      // Invalidate connection status to reflect block state
      queryClient.invalidateQueries({
        queryKey: ['connectionStatus', userId],
      });

      // Invalidate subscription status as blocked users can't be subscribed to
      queryClient.invalidateQueries({
        queryKey: ['subscriptionStatus', userId],
      });

      // Invalidate user data
      queryClient.invalidateQueries({
        queryKey: ['userData', userId],
      });
    },
  });
};

// Hook to unblock a user
export const useUnblockUser = () => {
  const queryClient = useQueryClient();

  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: unblockUserApi,
    onSuccess: (data, userId) => {
      // Invalidate connection status to reflect unblock state
      queryClient.invalidateQueries({
        queryKey: ['connectionStatus', userId],
      });

      // Invalidate subscription status as user can now be subscribed to
      queryClient.invalidateQueries({
        queryKey: ['subscriptionStatus', userId],
      });

      // Invalidate user data
      queryClient.invalidateQueries({
        queryKey: ['userData', userId],
      });
    },
  });
};

// Hook to connect to a user (send connection request)
export const useConnectUser = () => {
  const queryClient = useQueryClient();

  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: connectUserApi,
    onSuccess: (data, userId) => {
      // Invalidate connection status to reflect connection request
      queryClient.invalidateQueries({
        queryKey: ['connectionStatus', userId],
      });

      // Invalidate user data
      queryClient.invalidateQueries({
        queryKey: ['userData', userId],
      });
    },
  });
};

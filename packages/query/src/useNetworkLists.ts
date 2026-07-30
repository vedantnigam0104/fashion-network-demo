import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getUserConnectionsApi,
  getUserSubscribersApi,
  getUserSubscriptionsApi,
  respondToConnectionRequestApi,
  type NetworkListResponse,
  type RespondToConnectionRequestPayload,
} from '@shared/api/src/user';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useUserConnections = () =>
  useQuery<NetworkListResponse, ErrorResponse>({
    queryKey: ['userConnections'],
    queryFn: getUserConnectionsApi,
  });

export const useUserSubscribers = () =>
  useQuery<NetworkListResponse, ErrorResponse>({
    queryKey: ['userSubscribersList'],
    queryFn: getUserSubscribersApi,
  });

export const useUserSubscriptionsList = (userId?: string | number) =>
  useQuery<NetworkListResponse, ErrorResponse>({
    queryKey: ['userSubscriptionsList', userId],
    queryFn: () => getUserSubscriptionsApi(userId as string | number),
    enabled: !!userId,
  });

export const useRespondToConnectionRequest = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, RespondToConnectionRequestPayload>({
    mutationKey: ['respondToConnectionRequest'],
    mutationFn: (payload) => respondToConnectionRequestApi(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userConnections'] });
      queryClient.invalidateQueries({ queryKey: ['userSubscribersList'] });
    },
  });
};

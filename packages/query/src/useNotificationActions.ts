import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  markNotificationsStatusApi,
  acceptDenyCreditCoOwnerApi,
  type MarkNotificationStatusItem,
} from '@shared/api/src/user';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useMarkNotificationsStatus = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, MarkNotificationStatusItem[]>({
    mutationKey: ['markNotificationsStatus'],
    mutationFn: (items) => markNotificationsStatusApi(items),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userNotifications'] });
    },
  });
};

export const useAcceptDenyCreditCoOwner = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, string>({
    mutationKey: ['acceptDenyCreditCoOwner'],
    mutationFn: (url) => acceptDenyCreditCoOwnerApi(url),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userNotifications'] });
    },
  });
};

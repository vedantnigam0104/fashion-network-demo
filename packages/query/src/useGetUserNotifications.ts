import { getUserNotificationsApi } from '@shared/api';
import { useQuery } from '@tanstack/react-query';
import { ErrorResponse } from '../../api/src/axiosInstance';

export const useGetUserNotifcations = (id: number) => {
  return useQuery<any[], ErrorResponse>({
    queryKey: ['userNotifications', id],
    queryFn: () => getUserNotificationsApi(id!),
    enabled: !!id,
  });
};

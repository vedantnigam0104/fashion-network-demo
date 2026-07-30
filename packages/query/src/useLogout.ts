import { useMutation } from '@tanstack/react-query';
import { ErrorResponse } from '@shared/api/src/axiosInstance';
import { logoutApi, LogoutResponse } from '../../api/src';

export const useLogout = () =>
  useMutation<LogoutResponse, ErrorResponse>({
    mutationFn: () => logoutApi(),
  });

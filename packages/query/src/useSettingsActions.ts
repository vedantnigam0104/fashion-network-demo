import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  changePasswordApi,
  deactivateAccountApi,
  getAllBlockedUsersApi,
  getReferralsApi,
  type ChangePasswordPayload,
  type ChangePasswordResponse,
  type GetAllBlockedUsersResponse,
  type GetReferralsResponse,
} from '@shared/api/src/user';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useChangePassword = () =>
  useMutation<ChangePasswordResponse, ErrorResponse, ChangePasswordPayload>({
    mutationKey: ['changePassword'],
    mutationFn: (payload) => changePasswordApi(payload),
  });

export const useDeactivateAccount = () =>
  useMutation<{ success: boolean; message?: string }, ErrorResponse, void>({
    mutationKey: ['deactivateAccount'],
    mutationFn: () => deactivateAccountApi(),
  });

export const useBlockedUsersList = () =>
  useQuery<GetAllBlockedUsersResponse, ErrorResponse>({
    queryKey: ['blockedUsersList'],
    queryFn: getAllBlockedUsersApi,
  });

export const useReferrals = (pageNo = 1) =>
  useQuery<GetReferralsResponse, ErrorResponse>({
    queryKey: ['referrals', pageNo],
    queryFn: () => getReferralsApi(pageNo),
  });

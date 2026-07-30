import { useMutation } from '@tanstack/react-query';
import {
  updateUserApi,
  type UpdateUserRequest,
  type UpdateUserResponse,
} from '@shared/api/src';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useUpdateUser = () =>
  useMutation<UpdateUserResponse, ErrorResponse, UpdateUserRequest>({
    mutationFn: (payload) => updateUserApi(payload),
  });

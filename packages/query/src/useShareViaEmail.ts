import { useMutation } from '@tanstack/react-query';
import {
  shareViaEmailApi,
  type ShareViaEmailRequest,
  type ShareViaEmailResponse,
} from '@shared/api/src';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useShareViaEmail = () =>
  useMutation<ShareViaEmailResponse, ErrorResponse, ShareViaEmailRequest>({
    mutationFn: (payload) => shareViaEmailApi(payload),
  });

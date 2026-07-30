import {
  addUserMediaApi,
  AddUserMediaRequest,
  AddUserMediaResponse,
  removeUserMediaApi,
  RemoveUserMediaRequest,
  RemoveUserMediaResponse,
  uploadBannerApi,
  UploadBannerRequest,
  UploadBannerResponse,
} from '@shared/api/src';
import { ErrorResponse } from '@shared/api/src/axiosInstance';
import { useMutation } from '@tanstack/react-query';

export const useAddUserMedia = () =>
  useMutation<AddUserMediaResponse, ErrorResponse, AddUserMediaRequest>({
    mutationFn: (payload) => addUserMediaApi(payload),
  });

export const useRemoveUserMedia = () =>
  useMutation<RemoveUserMediaResponse, ErrorResponse, RemoveUserMediaRequest>({
    mutationFn: (payload) => removeUserMediaApi(payload),
  });

export const useUploadBanner = () =>
  useMutation<UploadBannerResponse, ErrorResponse, UploadBannerRequest>({
    mutationFn: (payload) => uploadBannerApi(payload),
  });

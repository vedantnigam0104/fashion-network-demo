import { useMutation } from '@tanstack/react-query';
import {
  saveProjectDetailApi,
  saveRoleDetailsApi,
  saveAuditionDetailsApi,
  type CastingProjectDetailPayload,
  type CastingProjectDetailResponse,
  type SaveRoleDetailsPayload,
  type SaveRoleDetailsResponse,
  type CastingAuditionPayload,
  type CastingAuditionResponse,
} from '@shared/api/src/casting';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useSaveProjectDetail = () =>
  useMutation<
    CastingProjectDetailResponse,
    ErrorResponse,
    CastingProjectDetailPayload
  >({
    mutationKey: ['saveProjectDetail'],
    mutationFn: (payload) => saveProjectDetailApi(payload),
  });

export const useSaveRoleDetails = () =>
  useMutation<SaveRoleDetailsResponse, ErrorResponse, SaveRoleDetailsPayload>({
    mutationKey: ['saveRoleDetails'],
    mutationFn: (payload) => saveRoleDetailsApi(payload),
  });

export const useSaveAuditionDetails = () =>
  useMutation<CastingAuditionResponse, ErrorResponse, CastingAuditionPayload>({
    mutationKey: ['saveAuditionDetails'],
    mutationFn: (payload) => saveAuditionDetailsApi(payload),
  });

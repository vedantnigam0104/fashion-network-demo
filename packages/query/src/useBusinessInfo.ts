import { ErrorResponse } from '@shared/api/src/axiosInstance';
import {
  deleteBusinessInfoApi,
  getBusinessInfoApi,
  getBusinessInfoListApi,
  saveBusinessInfoApi,
  type GetBusinessInfoApiResponse,
} from '@shared/api/src/business';
import {
  type GetBusinessInfoResponse,
  type SaveBusinessInfoRequest,
  type SaveBusinessInfoResponse,
} from '@shared/api/src/model/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

// Hook to get business info list for a user
export const useBusinessInfoList = (userId: string | number) =>
  useQuery<GetBusinessInfoApiResponse, ErrorResponse>({
    queryKey: ['businessInfoList', userId],
    queryFn: () => getBusinessInfoListApi(userId),
    enabled: !!userId,
    staleTime: 60_000,
  });

// Hook to get specific business info for editing
export const useBusinessInfo = (businessId: string | number) =>
  useQuery<GetBusinessInfoResponse, ErrorResponse>({
    queryKey: ['businessInfo', businessId],
    queryFn: () => getBusinessInfoApi(businessId),
    enabled: !!businessId,
    staleTime: 60_000,
  });

// Hook to save business info
export const useSaveBusinessInfo = () => {
  const queryClient = useQueryClient();

  return useMutation<
    SaveBusinessInfoResponse,
    ErrorResponse,
    SaveBusinessInfoRequest
  >({
    mutationFn: saveBusinessInfoApi,
    onSuccess: (data, variables) => {
      // Invalidate business info queries to refetch updated data
      queryClient.invalidateQueries({ queryKey: ['businessInfo'] });
      queryClient.invalidateQueries({ queryKey: ['businessInfoList'] });

      // If we have businessInfoId from response, we can update specific cache
      if (data.result?.businessInfoId) {
        queryClient.setQueryData(['businessInfo', data.result.businessInfoId], {
          success: true,
          message: data.message,
          result: data.result,
        });
      }
    },
    onError: (error) => {
      console.error('Failed to save business info:', error);
    },
  });
};

// Hook to delete business info
export const useDeleteBusinessInfo = () => {
  const queryClient = useQueryClient();

  return useMutation<
    { success: boolean; message: string },
    ErrorResponse,
    string | number
  >({
    mutationFn: deleteBusinessInfoApi,
    onSuccess: (_, businessId) => {
      // Remove from cache and invalidate list
      queryClient.removeQueries({ queryKey: ['businessInfo', businessId] });
      queryClient.invalidateQueries({ queryKey: ['businessInfoList'] });
    },
    onError: (error) => {
      console.error('Failed to delete business info:', error);
    },
  });
};

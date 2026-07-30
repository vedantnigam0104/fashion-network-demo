import { useQuery } from '@tanstack/react-query';
import {
  getSubscriptionApi,
  getSubscriptionDetailApi,
  GetSubscriptionDetailResponse,
  type GetSubscriptionResponse,
} from '@shared/api/src/subscription';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useSubscription = () =>
  useQuery<GetSubscriptionResponse, ErrorResponse>({
    queryKey: ['subscription'],
    queryFn: getSubscriptionApi,
    staleTime: 5 * 60 * 1000, // 5 min cache
  });

export const useSubscriptionDetail = (planId: string | number) =>
  useQuery<GetSubscriptionDetailResponse, ErrorResponse>({
    queryKey: ['subscriptionDetail', planId],
    queryFn: () => getSubscriptionDetailApi(planId),
    enabled: !!planId, // only fetch when a planId is provided
  });

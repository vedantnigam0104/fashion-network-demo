import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';

export interface Subscription {
  id: number;
  plan: string;
  status: string;
  startDate?: string;
  endDate?: string;
  // add fields you see in actual API response
}

export interface GetSubscriptionResponse {
  success: boolean;
  message?: string;
  result?: Subscription | null;
}

export const getSubscriptionApi =
  async (): Promise<GetSubscriptionResponse> => {
    const { data } = await AxiosInstance.get<GetSubscriptionResponse>(
      ApiConstants.subscription,
    );
    return data;
  };
export interface SubscriptionDetail {
  planId: number;
  subscriptionProductDTO: {
    productId: number;
    name: string;
    description: string;
    benefits: string[];
    userType: 'ARTIST' | 'BUSINESS';
  };
  subscriptionPriceDTOS: {
    amount: number;
    discountAmount: number;
    billingType: 'MONTHLY' | 'YEARLY';
    free: boolean;
  }[];
}

export interface GetSubscriptionDetailResponse {
  success: boolean;
  message?: string;
  result?: SubscriptionDetail;
}

export const getSubscriptionDetailApi = async (
  planId: string | number,
): Promise<GetSubscriptionDetailResponse> => {
  const { data } = await AxiosInstance.get<GetSubscriptionDetailResponse>(
    `${ApiConstants.subscription}/${planId}`,
  );
  return data;
};

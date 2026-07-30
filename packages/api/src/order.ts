import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';

export interface PlaceOrderRequest {
  userId: string | number;
  subscriptionPlanId: string | number;
  bookingId: string | number;
  billingType: 'MONTHLY' | 'YEARLY';
  orderStatus: 'PENDING' | 'CONFIRMED' | string;
  orderType: 'SUBSCRIPTION' | string;
}

export interface PlaceOrderResponse {
  success: boolean;
  message?: string;
  result?: {
    orderId: number;
    [key: string]: any;
  };
}

export const placeOrderApi = async (
  payload: PlaceOrderRequest,
): Promise<PlaceOrderResponse> => {
  const formData = new URLSearchParams();
  formData.append('userId', String(payload.userId));
  formData.append('subscriptionPlanId', String(payload.subscriptionPlanId));
  formData.append('bookingId', String(payload.bookingId));
  formData.append('billingType', payload.billingType);
  formData.append('orderStatus', payload.orderStatus);
  formData.append('orderType', payload.orderType);

  const { data } = await AxiosInstance.post<PlaceOrderResponse>(
    ApiConstants.placeOrder,
    formData.toString(),
    {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    },
  );
  return data;
};

export interface OrderStatus {
  orderId: number;
  status: string; // e.g. PENDING, SUCCESS, FAILED
  orderType: string;
  billingType?: string;
  subscriptionPlanId?: number;
  createdAt?: string;
  updatedAt?: string;
  // add other fields from response if needed
}

export interface GetOrderStatusResponse {
  success: boolean;
  message?: string;
  result?: OrderStatus;
}

export const getOrderStatusApi = async (
  orderId: string | number,
): Promise<GetOrderStatusResponse> => {
  const { data } = await AxiosInstance.get<GetOrderStatusResponse>(
    `${ApiConstants.orderStatus}/${orderId}`,
  );
  return data;
};

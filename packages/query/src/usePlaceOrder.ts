import { useMutation, useQuery } from '@tanstack/react-query';
import {
  getOrderStatusApi,
  GetOrderStatusResponse,
  placeOrderApi,
  type PlaceOrderRequest,
  type PlaceOrderResponse,
} from '@shared/api/src/order';
import type { ErrorResponse } from '@shared/api/src/axiosInstance';

export const usePlaceOrder = () =>
  useMutation<PlaceOrderResponse, ErrorResponse, PlaceOrderRequest>({
    mutationFn: (payload) => placeOrderApi(payload),
  });

export const useOrderStatus = (orderId: string | number) =>
  useQuery<GetOrderStatusResponse, ErrorResponse>({
    queryKey: ['orderStatus', orderId],
    queryFn: () => getOrderStatusApi(orderId),
    enabled: !!orderId,
    refetchInterval: 5000, // optional: auto-refresh every 5s until success/failure
  });

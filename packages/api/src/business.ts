import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';
import {
  GetBusinessInfoResponse,
  SaveBusinessInfoRequest,
  SaveBusinessInfoResponse,
} from './model/types';

export interface BusinessInfo {
  id: number;
  name: string;
  description?: string;
  industry?: string;
  location?: string;
  // add other fields you see from response
}

export interface GetBusinessInfoApiResponse {
  success: boolean;
  message?: string;
  result?: BusinessInfo[];
}

export const getBusinessInfoListApi = async (
  userId: string | number,
): Promise<GetBusinessInfoApiResponse> => {
  const { data } = await AxiosInstance.get<GetBusinessInfoApiResponse>(
    `${ApiConstants.getAllBusinessInfo}${userId}`,
  );
  return data;
};

// Get specific business info for editing
export const getBusinessInfoApi = async (
  businessId: string | number,
): Promise<GetBusinessInfoResponse> => {
  const { data } = await AxiosInstance.get<GetBusinessInfoResponse>(
    `${ApiConstants.getBusinessInfo}${businessId}`,
  );
  return data;
};

// Save business info (create or update)
export const saveBusinessInfoApi = async (
  businessData: SaveBusinessInfoRequest,
): Promise<SaveBusinessInfoResponse> => {
  const { data } = await AxiosInstance.post<SaveBusinessInfoResponse>(
    ApiConstants.saveBusinessInfo,
    businessData,
  );
  return data;
};

// Delete business info
export const deleteBusinessInfoApi = async (
  businessId: string | number,
): Promise<{ success: boolean; message: string }> => {
  const { data } = await AxiosInstance.delete(
    `${ApiConstants.deleteBusinessInfo}/${businessId}`,
  );
  return data;
};

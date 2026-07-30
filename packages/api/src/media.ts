import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';

export interface AddUserMediaRequest {
  file: File;
  mediaType: 'IMAGE' | 'VIDEO' | string;
  path: string;
}

export interface AddUserMediaResponse {
  success: boolean;
  message?: string;
  result?: {
    id: number;
    url: string;
    mediaType: string;
    path: string;
    [key: string]: unknown;
  };
}

export const addUserMediaApi = async (
  payload: AddUserMediaRequest,
): Promise<AddUserMediaResponse> => {
  const formData = new FormData();
  formData.append('file', payload.file);
  formData.append('mediaType', payload.mediaType);
  formData.append('path', payload.path);

  const { data } = await AxiosInstance.post<AddUserMediaResponse>(
    ApiConstants.uploadPortfolioMedia,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );

  return data;
};

export interface UploadBannerRequest {
  file: File;
  path: string;
  mediaType: string;
}

export interface UploadBannerResponse {
  success: boolean;
  message?: string;
  result?: {
    id: number;
    url: string;
    mediaType: string;
    path: string;
    [key: string]: unknown;
  };
}

export const uploadBannerApi = async (
  payload: UploadBannerRequest,
): Promise<UploadBannerResponse> => {
  const formData = new FormData();
  formData.append('multFile', payload.file);
  formData.append('path', payload.path);
  formData.append('mediaType', payload.mediaType);

  const { data } = await AxiosInstance.post<UploadBannerResponse>(
    ApiConstants.uploadMedia,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );

  return data;
};

export interface RemoveUserMediaItem {
  urls: { origSrc: string };
  mediaType: 'IMAGE' | 'VIDEO' | 'AUDIO' | 'DOCUMENT' | string;
  permanentDelete: boolean;
}
export interface RemoveUserMediaRequest {
  mediaUrls: RemoveUserMediaItem[];
}
export interface RemoveUserMediaResponse {
  success: boolean;
  message?: string;
  result?: unknown;
}

export const removeUserMediaApi = async (
  payload: RemoveUserMediaRequest,
): Promise<RemoveUserMediaResponse> => {
  const { data } = await AxiosInstance.delete<RemoveUserMediaResponse>(
    ApiConstants.deletePermanentAlbumMedia, // '/users/media/remove'
    { data: payload }, // IMPORTANT for DELETE+JSON
  );
  return data;
};

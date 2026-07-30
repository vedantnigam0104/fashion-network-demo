import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';

/* ------------------------------------------------------------------ */
/*  Collaborations — create/edit, list (active/past), detail, delete.  */
/*  Ports Angular's services/collaboration.service.ts. This whole       */
/*  domain had zero React footprint — found via the "Collaborations"   */
/*  nav link in Angular's real logged-in header, which pointed nowhere */
/*  on the React side (the link itself wasn't even present).           */
/* ------------------------------------------------------------------ */

// Matches Angular's CollabListTypeEnum exactly.
export type CollabStatus = 'PUBLISH' | 'PAST_COLLAB';

export interface CollabPayload {
  id?: number;
  collabTitle: string;
  collabType: string;
  collabCategory: string;
  collabDescription: string;
  collabRoles: string[];
  location: string;
  country: string;
  remoteOpportunity?: boolean;
  attachFileUrl?: string[];
}

export interface CollabItem extends CollabPayload {
  id: number;
  postDate?: string;
  [key: string]: unknown;
}

export interface CollabResponse {
  success: boolean;
  message?: string;
  result?: CollabItem;
}

export const createOrUpdateCollabApi = async (
  payload: CollabPayload,
): Promise<CollabResponse> => {
  const { data } = await AxiosInstance.post<CollabResponse>(
    ApiConstants.collaboration,
    payload,
  );
  return data;
};

export const getCollaborationByIdApi = async (
  id: string | number,
): Promise<CollabResponse> => {
  const { data } = await AxiosInstance.get<CollabResponse>(
    `${ApiConstants.collaboration}/${id}`,
  );
  return data;
};

export interface CollabListResponse {
  success: boolean;
  message?: string;
  result?: {
    collabList: CollabItem[];
    totalPages: number;
    totalCount?: number;
  };
}

export const getCollabForUserStatusApi = async (
  status: CollabStatus,
  pageNo = 1,
  pageSize = 10,
): Promise<CollabListResponse> => {
  const { data } = await AxiosInstance.get<CollabListResponse>(
    `${ApiConstants.collaboration}/user/${status}?pageNo=${pageNo}&pageSize=${pageSize}`,
  );
  return data;
};

export const getAllCollabForUserApi = async (
  pageNo = 1,
  pageSize = 10,
): Promise<CollabListResponse> => {
  const { data } = await AxiosInstance.get<CollabListResponse>(
    `${ApiConstants.collaboration}/all?pageNo=${pageNo}&pageSize=${pageSize}`,
  );
  return data;
};

export const deleteUserCollabApi = async (
  id: string | number,
): Promise<any> => {
  const { data } = await AxiosInstance.delete(
    `${ApiConstants.collaboration}/${id}`,
  );
  return data;
};

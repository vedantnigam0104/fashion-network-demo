import {
  SaveEventDetailsPayload,
  SavePromoPayload,
  SaveTicketsPayload,
} from '../../../apps/web/src/lib/event-serializer';
import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';
import { EventStatus, GetAllEventsResponse } from './model/types';

export type EventsTab = 'UPCOMING' | 'PAST' | 'DRAFT';

export interface GetEventsByTabParams {
  pageNo: number;
  pageSize: number;
  activeTab: EventsTab; // 'UPCOMING' | 'PAST' | 'DRAFT'
}

export interface GetEventsByTabResponse {
  success: boolean;
  result: {
    eventsList: any[];
    totalCount: number;
    totalPages: number;
    page: number;
    pageSize: number;
    totalCountPast?: number;
    totalPagesPast?: number;
    pagePast?: number;
    pageSizePast?: number;
  };
}

export interface GetAllEventsParams {
  pageNo: number;
  pageSize: number;
  jobFilter?: EventStatus;
}

export async function getAllEventsApi(
  { pageNo, pageSize }: GetAllEventsParams,
  signal?: AbortSignal,
): Promise<GetAllEventsResponse> {
  const url = `${ApiConstants.getAllEvents}?pageNo=${pageNo}&pageSize=${pageSize}`;

  const { data } = await AxiosInstance.get<GetAllEventsResponse>(url, {
    signal,
  });

  return data;
}

export const saveEventInfoApi = async (payload: any) => {
  const endpoint = ApiConstants.addEventInfo;
  const { data } = await AxiosInstance.post(endpoint, payload);
  return data;
};

export const saveEventDetailsApi = async (payload: SaveEventDetailsPayload) => {
  const { data } = await AxiosInstance.post(
    ApiConstants.addEventDetails,
    payload,
  );
  return data;
};

export const saveTicketsApi = async (payload: SaveTicketsPayload) => {
  const { data } = await AxiosInstance.post(
    ApiConstants.addTicketDetails,
    payload,
  );
  return data;
};

export const applyPromoCodeApi = async (payload: SavePromoPayload) => {
  const { data } = await AxiosInstance.post(
    ApiConstants.applyPromoCode,
    payload,
  );
  return data;
};

export const publishEventApi = async (payload: any) => {
  const { data } = await AxiosInstance.post(
    ApiConstants.publishEventData,
    payload,
  );
  return data;
};

export async function getEventByIdApi(id: number) {
  const url = `${ApiConstants.getEventsDataId}/${id}`;
  const { data } = await AxiosInstance.get(url);
  return data;
}

export async function getEventsByTabApi(
  { pageNo, pageSize, activeTab }: GetEventsByTabParams,
  signal?: AbortSignal,
): Promise<GetEventsByTabResponse> {
  const url = `${ApiConstants.searchEvents}${activeTab}?pageNo=${pageNo}&pageSize=${pageSize}`;

  const { data } = await AxiosInstance.get<GetEventsByTabResponse>(url, {
    signal,
  });

  return data;
}

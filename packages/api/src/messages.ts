import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';
import { MessageDTO } from './model/types';

export const getMessagesHistory = async (
  fromUserId: number,
  toUserId: number,
): Promise<MessageDTO[]> => {
  const url = `${ApiConstants.getMessagesHistoryApi}/${fromUserId}/${toUserId}`;
  const { data } = await AxiosInstance.get<MessageDTO[]>(url);
  return data;
};

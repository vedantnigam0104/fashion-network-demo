import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';
import { ContactDto } from './model/types';

export const getUserContacts = async (
  userId: number,
): Promise<ContactDto[]> => {
  const url = `${ApiConstants.userContacts}${userId}`;
  const { data } = await AxiosInstance.get<ContactDto[]>(url);
  return data;
};

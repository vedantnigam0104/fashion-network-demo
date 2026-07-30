import { useQuery } from '@tanstack/react-query';
import {
  getUserByIdentifierApi,
  type GetUserByIdentifierResponse,
} from '@shared/api/src/user';
import { ErrorResponse } from '../../api/src/axiosInstance';

export const useUserByIdentifier = (identifier: string) =>
  useQuery<GetUserByIdentifierResponse, ErrorResponse>({
    queryKey: ['userByIdentifier', identifier],
    queryFn: () => getUserByIdentifierApi(identifier),
    enabled: !!identifier,
  });

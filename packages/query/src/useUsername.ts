import { useQuery } from '@tanstack/react-query';
import { getUsernameApi, type UsernameResponse } from '@shared/api/src';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useUsername = () =>
  useQuery<UsernameResponse, ErrorResponse>({
    queryKey: ['username'],
    queryFn: getUsernameApi,
    staleTime: 60_000, // cache for 1 min
    refetchOnWindowFocus: false,
  });

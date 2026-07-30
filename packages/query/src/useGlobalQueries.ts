import { getAllLookupsApi, LookupResponse } from '@shared/api';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';

export const useAllLookupsQuery = (
  options?: Omit<
    UseQueryOptions<LookupResponse, unknown, LookupResponse, ['getAllLookups']>,
    'queryKey' | 'queryFn'
  >,
) => {
  return useQuery({
    queryKey: ['getAllLookups'],
    queryFn: getAllLookupsApi,
    ...options,
  });
};

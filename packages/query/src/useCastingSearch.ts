import { useQuery } from '@tanstack/react-query';
import {
  searchCastingApi,
  type CastingSearchRequest,
  type CastingSearchResponse,
} from '@shared/api/src/casting';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useCastingSearch = (
  body: CastingSearchRequest,
  pageNo = 1,
  pageSize = 10,
) =>
  useQuery<CastingSearchResponse, ErrorResponse>({
    queryKey: ['castingSearch', body, pageNo, pageSize],
    queryFn: () => searchCastingApi(body, pageNo, pageSize),
    enabled: !!body?.userId, // only fire if we have a userId
  });

import { useQuery } from '@tanstack/react-query';
import {
  getCastingDetailsApi,
  type CastingDetailsResponse,
} from '@shared/api/src/casting';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useCastingDetails = (id?: string | number) =>
  useQuery<CastingDetailsResponse, ErrorResponse>({
    queryKey: ['castingDetails', id],
    queryFn: () => getCastingDetailsApi(id as string | number),
    enabled: !!id,
  });

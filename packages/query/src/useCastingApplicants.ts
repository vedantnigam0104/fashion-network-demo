import { useQuery } from '@tanstack/react-query';
import {
  getCastingApplicantsApi,
  type GetCastingApplicantsRequest,
  type CastingApplicant,
} from '@shared/api/src/casting';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useCastingApplicants = (
  request: GetCastingApplicantsRequest | undefined,
) =>
  useQuery<CastingApplicant[], ErrorResponse>({
    queryKey: ['castingApplicants', request],
    queryFn: () => getCastingApplicantsApi(request as GetCastingApplicantsRequest),
    enabled: !!request?.externalId && !!request?.userId,
  });

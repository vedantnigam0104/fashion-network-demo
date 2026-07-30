import { getCastingByFilterForLanding } from '@shared/api';
import { useQuery } from '@tanstack/react-query';

export const useCastingByFilterForLanding = () => {
  return useQuery({
    queryKey: ['castingForLanding'],
    queryFn: () => getCastingByFilterForLanding(),
  });
};

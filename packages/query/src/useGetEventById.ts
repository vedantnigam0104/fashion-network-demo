// src/hooks/events/useGetEventById.ts
import { getEventByIdApi } from '@shared/api';
import { useQuery } from '@tanstack/react-query';

export const useGetEventById = (id: number) => {
  const numeric = typeof id === 'string' ? Number(id) : id;
  return useQuery({
    queryKey: ['eventById', numeric],
    queryFn: () => getEventByIdApi(numeric),
    enabled: !!numeric,
  });
};

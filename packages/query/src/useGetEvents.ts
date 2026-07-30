import {
  getAllEventsApi,
  GetAllEventsParams,
  GetAllEventsResponse,
} from '@shared/api';
import { useInfiniteQuery } from '@tanstack/react-query';

export type EventsTab = 'UPCOMING' | 'PAST';

export function useInfiniteEvents(
  params: Omit<GetAllEventsParams, 'pageNo'> & {
    activeTab: EventsTab;
    enabled?: boolean;
  },
) {
  const { pageSize, activeTab, enabled } = params;

  return useInfiniteQuery<GetAllEventsResponse, unknown, GetAllEventsResponse>({
    queryKey: ['events', { pageSize, activeTab }],
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      getAllEventsApi({ pageNo: pageParam as number, pageSize }, signal),
    enabled: enabled,

    getNextPageParam: (lastPage) => {
      const r = lastPage.result;

      if (activeTab === 'PAST') {
        const current = r.pagePast ?? 1;
        const total = r.totalPagesPast ?? 1;
        return current < total ? current + 1 : undefined;
      }
      const current = r.page ?? 1;
      const total = r.totalPages ?? 1;
      return current < total ? current + 1 : undefined;
    },
  });
}

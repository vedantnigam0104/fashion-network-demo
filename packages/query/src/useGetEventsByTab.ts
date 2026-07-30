import { useInfiniteQuery } from '@tanstack/react-query';
import {
  EventsTab,
  getEventsByTabApi,
  GetEventsByTabResponse,
} from '@shared/api';

export function useInfiniteEventsByTab(params: {
  pageSize?: number;
  activeTab: EventsTab;
}) {
  const { pageSize = 10, activeTab } = params;

  return useInfiniteQuery<
    GetEventsByTabResponse,
    unknown,
    GetEventsByTabResponse
  >({
    queryKey: ['events-by-tab', { pageSize, activeTab }],
    initialPageParam: 1,
    queryFn: ({ pageParam = 1, signal }) =>
      getEventsByTabApi(
        { pageNo: pageParam as number, pageSize, activeTab },
        signal,
      ),
    getNextPageParam: (lastPage) => {
      const r = lastPage.result;
      if (!r) return undefined;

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

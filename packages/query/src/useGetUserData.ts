import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import {
  getUserAssociatesData,
  userDataApi,
  recommendationApi,
  projectsApi,
  GetProjectsParams,
  getProjectDetailsApi,
  getSearchedUsersApi,
} from '../../api/src/user';
import { SearchUsersQuery, SearchUsersResponse } from '@shared/api';

type SearchUsersVars = {
  query: SearchUsersQuery;
  // payload?: SearchUsersPayload;
};

export const useGetUserData = (userId: string) => {
  return useQuery({
    queryKey: ['userData', { userId }],
    queryFn: userDataApi,
  });
};

export const useGetAssociatesData = (userId: number) => {
  return useQuery({
    queryKey: ['userData', { userId }],
    queryFn: getUserAssociatesData,
  });
};

export const useGetRecommendations = (pageNo: number, pageSize: number) => {
  return useQuery({
    queryKey: ['recommendations', { pageNo, pageSize }],
    queryFn: recommendationApi,
  });
};

export function useInfiniteProjects(params: GetProjectsParams) {
  return useInfiniteQuery({
    queryKey: ['projects', params],
    queryFn: projectsApi,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const currentServerPage = lastPage.page;
      const totalPages = lastPage.totalPages;
      const hasMore = currentServerPage + 1 < totalPages;
      return hasMore ? currentServerPage + 2 : undefined;
    },
  });
}

export const useGetProjectDetails = (albumId?: number) => {
  return useQuery({
    queryKey: ['projectDetails', albumId],
    queryFn: () => getProjectDetailsApi(albumId!),
    enabled: !!albumId,
  });
};

export const useSearchUsers = () => {
  return useMutation<SearchUsersResponse, unknown, SearchUsersVars>({
    mutationKey: ['searchUsers'],
    mutationFn: ({ query }) => getSearchedUsersApi(query),
  });
};

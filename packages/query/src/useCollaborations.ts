import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createOrUpdateCollabApi,
  getCollaborationByIdApi,
  getCollabForUserStatusApi,
  getAllCollabForUserApi,
  deleteUserCollabApi,
  type CollabPayload,
  type CollabResponse,
  type CollabListResponse,
  type CollabStatus,
} from '@shared/api/src/collaboration';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useSaveCollab = () => {
  const queryClient = useQueryClient();
  return useMutation<CollabResponse, ErrorResponse, CollabPayload>({
    mutationKey: ['saveCollab'],
    mutationFn: (payload) => createOrUpdateCollabApi(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collabList'] });
    },
  });
};

export const useCollabById = (id?: string | number) =>
  useQuery<CollabResponse, ErrorResponse>({
    queryKey: ['collabDetails', id],
    queryFn: () => getCollaborationByIdApi(id as string | number),
    enabled: !!id,
  });

export const useCollabForStatus = (
  status: CollabStatus,
  pageNo = 1,
  pageSize = 10,
) =>
  useQuery<CollabListResponse, ErrorResponse>({
    queryKey: ['collabList', status, pageNo, pageSize],
    queryFn: () => getCollabForUserStatusApi(status, pageNo, pageSize),
  });

export const useAllCollabForUser = (pageNo = 1, pageSize = 10) =>
  useQuery<CollabListResponse, ErrorResponse>({
    queryKey: ['collabList', 'all', pageNo, pageSize],
    queryFn: () => getAllCollabForUserApi(pageNo, pageSize),
  });

export const useDeleteCollab = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: (id) => deleteUserCollabApi(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collabList'] });
    },
  });
};

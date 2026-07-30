import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getBucketListByTypeApi,
  getBucketDetailApi,
  createBucketApi,
  addMediaToBucketApi,
  removeMediaFromBucketApi,
  addAlbumToBucketApi,
  removeAlbumFromBucketApi,
  addMediaBookmarkApi,
  removeMediaBookmarkApi,
  type BucketType,
  type GetBucketListResponse,
  type GetBucketDetailResponse,
  type CreateBucketPayload,
} from '@shared/api/src/user';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useBucketList = (bucketType: BucketType) =>
  useQuery<GetBucketListResponse, ErrorResponse>({
    queryKey: ['bucketList', bucketType],
    queryFn: () => getBucketListByTypeApi(bucketType),
  });

export const useBucketDetail = (
  bucketType: BucketType,
  bucketId?: string | number,
) =>
  useQuery<GetBucketDetailResponse, ErrorResponse>({
    queryKey: ['bucketDetail', bucketType, bucketId],
    queryFn: () =>
      getBucketDetailApi(bucketType, bucketId as string | number),
    enabled: !!bucketId,
  });

export const useCreateBucket = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, CreateBucketPayload>({
    mutationFn: (payload) => createBucketApi(payload),
    onSuccess: (_d, payload) => {
      queryClient.invalidateQueries({
        queryKey: ['bucketList', payload.bucketType],
      });
    },
  });
};

export const useAddMediaToBucket = () => {
  const queryClient = useQueryClient();
  return useMutation<
    any,
    ErrorResponse,
    { bucketIds: number[]; mediaId: number }
  >({
    mutationFn: ({ bucketIds, mediaId }) =>
      addMediaToBucketApi(bucketIds, mediaId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bucketList'] });
      queryClient.invalidateQueries({ queryKey: ['bucketDetail'] });
    },
  });
};

export const useRemoveMediaFromBucket = () => {
  const queryClient = useQueryClient();
  return useMutation<
    any,
    ErrorResponse,
    { bucketId: number; mediaId: number }
  >({
    mutationFn: ({ bucketId, mediaId }) =>
      removeMediaFromBucketApi(bucketId, mediaId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bucketDetail'] });
    },
  });
};

export const useAddAlbumToBucket = () => {
  const queryClient = useQueryClient();
  return useMutation<
    any,
    ErrorResponse,
    { bucketIds: number[]; albumId: number }
  >({
    mutationFn: ({ bucketIds, albumId }) =>
      addAlbumToBucketApi(bucketIds, albumId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bucketList'] });
      queryClient.invalidateQueries({ queryKey: ['bucketDetail'] });
    },
  });
};

export const useRemoveAlbumFromBucket = () => {
  const queryClient = useQueryClient();
  return useMutation<
    any,
    ErrorResponse,
    { bucketId: number; albumId: number }
  >({
    mutationFn: ({ bucketId, albumId }) =>
      removeAlbumFromBucketApi(bucketId, albumId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bucketDetail'] });
    },
  });
};

export const useAddMediaBookmark = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, number>({
    mutationFn: (mediaId) => addMediaBookmarkApi(mediaId),
    onSuccess: (_d, mediaId) =>
      queryClient.invalidateQueries({ queryKey: ['viewMedia', mediaId] }),
  });
};

export const useRemoveMediaBookmark = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, number>({
    mutationFn: (mediaId) => removeMediaBookmarkApi(mediaId),
    onSuccess: (_d, mediaId) =>
      queryClient.invalidateQueries({ queryKey: ['viewMedia', mediaId] }),
  });
};

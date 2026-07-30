import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getUserAlbumsApi,
  getAlbumsByUsernameApi,
  getAlbumByIdApi,
  viewAlbumApi,
  viewMediaApi,
  createAlbumApi,
  likeAlbumApi,
  unlikeAlbumApi,
  likeMediaApi,
  unlikeMediaApi,
  type PortfolioAlbumsResponse,
  type PortfolioAlbumResponse,
  type PortfolioMediaResponse,
  type CreateAlbumPayload,
} from '@shared/api/src/portfolio';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useUserAlbums = () =>
  useQuery<PortfolioAlbumsResponse, ErrorResponse>({
    queryKey: ['userAlbums'],
    queryFn: getUserAlbumsApi,
  });

export const useAlbumsByUsername = (username?: string) =>
  useQuery<PortfolioAlbumsResponse, ErrorResponse>({
    queryKey: ['albumsByUsername', username],
    queryFn: () => getAlbumsByUsernameApi(username as string),
    enabled: !!username,
  });

// Prefill for the edit form (plain GET, no view-count side effect).
export const useAlbumById = (albumId?: string | number) =>
  useQuery<PortfolioAlbumResponse, ErrorResponse>({
    queryKey: ['albumById', albumId],
    queryFn: () => getAlbumByIdApi(albumId as string | number),
    enabled: !!albumId,
  });

// The real "open this album" view, used by the album detail page.
export const useViewAlbum = (albumId?: string | number) =>
  useQuery<PortfolioAlbumResponse, ErrorResponse>({
    queryKey: ['viewAlbum', albumId],
    queryFn: () => viewAlbumApi(albumId as string | number),
    enabled: !!albumId,
  });

export const useViewMedia = (mediaId?: string | number) =>
  useQuery<PortfolioMediaResponse, ErrorResponse>({
    queryKey: ['viewMedia', mediaId],
    queryFn: () => viewMediaApi(mediaId as string | number),
    enabled: !!mediaId,
  });

export const useCreateAlbum = () => {
  const queryClient = useQueryClient();
  return useMutation<PortfolioAlbumResponse, ErrorResponse, CreateAlbumPayload>({
    mutationKey: ['createAlbum'],
    mutationFn: (payload) => createAlbumApi(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userAlbums'] });
    },
  });
};

export const useLikeAlbum = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: (albumId) => likeAlbumApi(albumId),
    onSuccess: (_d, albumId) =>
      queryClient.invalidateQueries({ queryKey: ['viewAlbum', albumId] }),
  });
};

export const useUnlikeAlbum = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: (albumId) => unlikeAlbumApi(albumId),
    onSuccess: (_d, albumId) =>
      queryClient.invalidateQueries({ queryKey: ['viewAlbum', albumId] }),
  });
};

export const useLikeMedia = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: (mediaId) => likeMediaApi(mediaId),
    onSuccess: (_d, mediaId) =>
      queryClient.invalidateQueries({ queryKey: ['viewMedia', mediaId] }),
  });
};

export const useUnlikeMedia = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: (mediaId) => unlikeMediaApi(mediaId),
    onSuccess: (_d, mediaId) =>
      queryClient.invalidateQueries({ queryKey: ['viewMedia', mediaId] }),
  });
};

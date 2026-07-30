import { ErrorResponse } from '@shared/api/src/axiosInstance';
import {
  addProfileToListApi,
  createProfileListApi,
  CreateProfileListPayload,
  getProfileListsApi,
  ProfileListsResponse,
  removeProfileFromListApi,
} from '@shared/api/src/user';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

// Hook to get profile lists
export const useGetProfileLists = () =>
  useQuery<ProfileListsResponse, ErrorResponse>({
    queryKey: ['profileLists'],
    queryFn: getProfileListsApi,
  });

// Hook to create new profile list
export const useCreateProfileList = () => {
  const queryClient = useQueryClient();

  return useMutation<any, ErrorResponse, CreateProfileListPayload>({
    mutationFn: createProfileListApi,
    onSuccess: () => {
      // Invalidate profile lists to refetch updated data
      queryClient.invalidateQueries({
        queryKey: ['profileLists'],
      });
    },
  });
};

// Hook to add profile to list(s)
export const useAddProfileToList = () => {
  const queryClient = useQueryClient();

  return useMutation<
    any,
    ErrorResponse,
    { userId: string | number; listIds: number[] }
  >({
    mutationFn: ({ userId, listIds }) => addProfileToListApi(userId, listIds),
    onSuccess: () => {
      // Invalidate profile lists to refetch updated data
      queryClient.invalidateQueries({
        queryKey: ['profileLists'],
      });
    },
  });
};

// Hook to remove profile from list
export const useRemoveProfileFromList = () => {
  const queryClient = useQueryClient();

  return useMutation<
    any,
    ErrorResponse,
    { listId: number; userId: string | number }
  >({
    mutationFn: ({ listId, userId }) =>
      removeProfileFromListApi(listId, userId),
    onSuccess: () => {
      // Invalidate profile lists to refetch updated data
      queryClient.invalidateQueries({
        queryKey: ['profileLists'],
      });
    },
  });
};

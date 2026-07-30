import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProfileUpdateData } from '../../api/src/model/types';
import { updateUserProfileApi } from '../../api/src/user';

interface UpdateProfileParams {
  profileData: ProfileUpdateData;
  userData: any;
}

export const useUpdateUserProfile = (userId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: UpdateProfileParams) =>
      updateUserProfileApi({
        userId,
        profileData: params.profileData,
        userData: params.userData,
      }),
    onSuccess: () => {
      // Invalidate and refetch user data after successful update
      queryClient.invalidateQueries({ queryKey: ['userData', { userId }] });
    },
    onError: (error) => {
      console.error('Profile update failed:', error);
    },
  });
};

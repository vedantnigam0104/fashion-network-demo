// hooks/usePatchUserProfile.ts
import { JsonPatchOp, patchUserProfileApi } from '@shared/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const usePatchUserProfile = (userId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (patch: JsonPatchOp[]) =>
      patchUserProfileApi({ userId, patch }),
    onSuccess: () => {
      // Refresh the user data after successful patch
      queryClient.invalidateQueries({ queryKey: ['userData', { userId }] });
    },
    onError: (error) => {
      console.error('User profile patch failed:', error);
    },
  });
};

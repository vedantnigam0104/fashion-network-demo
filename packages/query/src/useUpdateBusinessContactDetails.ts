import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchBusinessContactDetailsApi } from '../../api/src/user';

export const useUpdateBusinessContactDetails = (userId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: { patch: any[] }) =>
      patchBusinessContactDetailsApi({ userId, patch: params.patch }),
    onSuccess: () => {
      // Refresh the user data to reflect latest contact details
      queryClient.invalidateQueries({ queryKey: ['userData', { userId }] });
    },
    onError: (error) => {
      console.error('Business contact update failed:', error);
    },
  });
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  saveCastingActionApi,
  type SaveCastingActionRequest,
  type SaveCastingActionResponse,
} from '@shared/api/src/casting';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useSaveCastingAction = () => {
  const queryClient = useQueryClient();

  return useMutation<
    SaveCastingActionResponse,
    ErrorResponse,
    SaveCastingActionRequest
  >({
    mutationKey: ['saveCastingAction'],
    mutationFn: (payload) => saveCastingActionApi(payload),
    onSuccess: (_data, variables) => {
      // Keep the details view (isSaved/isApplied) and any casting lists
      // in sync after a successful apply/save/unsave action.
      queryClient.invalidateQueries({
        queryKey: ['castingDetails', String(variables.castingProjectDetailId)],
      });
      queryClient.invalidateQueries({ queryKey: ['castingSearch'] });
    },
  });
};

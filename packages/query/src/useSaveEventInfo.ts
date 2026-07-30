import { saveEventInfoApi } from '@shared/api';
import { useMutation } from '@tanstack/react-query';

export const useSaveEventInfo = () => {
  return useMutation({
    mutationKey: ['saveEventInfo'],
    mutationFn: (payload: any) => saveEventInfoApi(payload),
  });
};

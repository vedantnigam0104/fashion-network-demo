import { publishEventApi } from '@shared/api';
import { useMutation } from '@tanstack/react-query';

export const usePublishEvent = () => {
  return useMutation({
    mutationKey: ['publishEvent'],
    mutationFn: (payload: any) => publishEventApi(payload),
  });
};

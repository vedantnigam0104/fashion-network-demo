// src/hooks/events/useSaveEventDetails.ts
import { saveEventDetailsApi } from '@shared/api';
import { useMutation } from '@tanstack/react-query';
import { SaveEventDetailsPayload } from '../../../apps/web/src/lib/event-serializer';

export const useSaveEventDetails = () => {
  return useMutation({
    mutationKey: ['saveEventDetails'],
    mutationFn: (payload: SaveEventDetailsPayload) =>
      saveEventDetailsApi(payload),
  });
};

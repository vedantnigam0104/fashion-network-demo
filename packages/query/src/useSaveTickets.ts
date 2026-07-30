import { saveTicketsApi } from '@shared/api';
import { useMutation } from '@tanstack/react-query';
import { SaveTicketsPayload } from '../../../apps/web/src/lib/event-serializer';

export const useSaveTickets = () => {
  return useMutation({
    mutationKey: ['saveTickets'],
    mutationFn: (payload: SaveTicketsPayload) => saveTicketsApi(payload),
  });
};

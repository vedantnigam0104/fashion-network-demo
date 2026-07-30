import { useMutation } from '@tanstack/react-query';
import { applyPromoCodeApi } from '@shared/api';
import { SavePromoPayload } from '../../../apps/web/src/lib/event-serializer';

export const useApplyPromoCode = () => {
  return useMutation({
    mutationKey: ['applyPromoCode'],
    mutationFn: (payload: SavePromoPayload) => applyPromoCodeApi(payload),
  });
};

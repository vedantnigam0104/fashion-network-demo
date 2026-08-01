'use client';
import React, { useState } from 'react';
import { useFormContext } from '@/src/context/event-context';
import CardList from './tickets/CardList';
import PromoCard from './promo/PromoCard';
import { Button } from '@shared/ui';
import PromoForm from './promo/PromoForm';
import { Ticket } from 'lucide-react';
import { useApplyPromoCode, useSaveEventDetails } from '@/src/services/mockEventHooks';
import { mapServerErrorsToForm } from '@/src/lib/error-mapper';
import { serializeFormToPromoPayload } from '@/src/lib/event-serializer';

export default function PromoCodesStep() {
  const [adding, setAdding] = useState(false);
  const { form, setField, setError, next, back } = useFormContext();
  const promos = form.promos!;
  const applyPromo = useApplyPromoCode();
  const saveDetails = useSaveEventDetails();

  const handleAdd = (p: any) => setField('promos', [...promos, p]);
  const handleUpdate = (idx: number, p: any) =>
    setField(
      'promos',
      promos.map((it: any, i: number) => (i === idx ? p : it)),
    );
  const handleDelete = (idx: number) =>
    setField(
      'promos',
      promos.filter((_: any, i: number) => i !== idx),
    );

  const onNext = async () => {
    // if (!validate()) return;

    // ensure event exists
    if (!form.eventId) {
      try {
        const payloadDetails = await import('@/src/lib/event-serializer').then(
          (m) => m.serializeFormToDetailsPayload(form),
        );
        const detailsRes = await saveDetails.mutateAsync(payloadDetails);

      if (detailsRes.success && detailsRes.result.eventId) {
        setField("eventId", detailsRes.result.eventId);
      }
      } catch (err: any) {
        const serverErrors = err?.response?.data?.errors;
        if (serverErrors) mapServerErrorsToForm(serverErrors, setError);
        return;
      }
    }

    const payload = serializeFormToPromoPayload(form);

    applyPromo.mutate(payload, {
      onSuccess: (res: any) => {
        // TODO: reconcile server promo ids into form.promos if returned
        next();
      },
      onError: (err: any) => {
        const serverErrors = err?.response?.data?.errors;
        if (serverErrors) mapServerErrorsToForm(serverErrors, setError);
      },
    });
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-semibold">Promo Codes</h3>
          <p className="text-sm text-muted-foreground">
            Create and manage promotional codes for discounts
          </p>
        </div>
        <div className="mt-1">
          <Ticket size={40} color="gray" />
        </div>
      </div>

      <CardList
        items={promos}
        onDelete={handleDelete}
        addButtonText={'+ Add New Promo'}
        renderCard={(item, idx, onEdit, onDelete) => (
          <PromoCard
            promo={item}
            index={idx}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
        renderForm={(item, idx, onSave, onCancel) => (
          <PromoForm
            initial={item ?? undefined}
            onSave={(p) => {
              if (idx === null) {
                handleAdd(p);
                onSave(p);
              } else {
                handleUpdate(idx, p);
                onSave(p);
              }
            }}
            onCancel={onCancel}
          />
        )}
        emptyPlaceholder={
          <div className="text-sm text-muted-foreground">
            No promo codes yet
          </div>
        }
        adding={adding}
        setAdding={setAdding}
      />

      <div className="flex justify-between pt-6">
        <Button height="35px" variant="gray" onClick={back}>
          Back
        </Button>
        <Button
          height="35px"
          onClick={onNext}
          disabled={
            applyPromo.isPending || adding || (!adding && !form.promos?.length)
          }>
          {applyPromo.isPending || saveDetails.isPending
            ? 'Saving...'
            : 'Save & Continue'}
        </Button>
      </div>
    </div>
  );
}

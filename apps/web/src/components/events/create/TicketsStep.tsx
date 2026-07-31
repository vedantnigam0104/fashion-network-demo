'use client';

import React, { useState } from 'react';
import CardList from './tickets/CardList';
import TicketCard from './tickets/TicketCard';
import TicketForm from './tickets/TicketForm';
import { Button } from '@shared/ui';
import { useFormContext } from '@/src/context/event-context';
import { Ticket } from 'lucide-react';
import { mapServerErrorsToForm } from '@/src/lib/error-mapper';
import { useSaveEventDetails, useSaveTickets } from '@/src/services/mockEventHooks';
import { serializeFormToTicketsPayload } from '@/src/lib/event-serializer';

export default function TicketsStep() {
  const [adding, setAdding] = useState(false);
  const { form, setField, setError, next, back } = useFormContext();
  const saveTickets = useSaveTickets();
  const saveDetails = useSaveEventDetails();

  const tickets = form.tickets ?? [];

  const handleAdd = (t: any) => {
    const nextArr = [...tickets, t];
    setField('tickets', nextArr);
  };

  const handleUpdate = (index: number, t: any) => {
    const nextArr = tickets.map((it: any, i: number) => (i === index ? t : it));
    setField('tickets', nextArr);
  };

  const handleDelete = (index: number) => {
    const nextArr = tickets.filter((_: any, i: number) => i !== index);
    setField('tickets', nextArr);
  };

  const onNext = async () => {
    // if (!validate()) return;

    // if (!form.eventId) {
    //   try {
    //     const payloadDetails = await import('@/src/lib/event-serializer').then(
    //       (m) => m.serializeFormToDetailsPayload(form),
    //     );
    //     const detailsRes = await saveDetails.mutateAsync(payloadDetails);
    //     if (detailsRes && detailsRes.eventId) {
    //       setField('eventId', detailsRes.eventId);
    //     }
    //   } catch (err: any) {
    //     const serverErrors = err?.response?.data?.errors;
    //     if (serverErrors) mapServerErrorsToForm(serverErrors, setError);
    //     return;
    //   }
    // }

    const payload = serializeFormToTicketsPayload(form);

    saveTickets.mutate(payload, {
      onSuccess: (res: any) => {
        // if server returns ticket ids, reconcile them into form.tickets
        // TODO: map server ticket ids to local tickets if response includes them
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
          <h3 className="text-2xl font-semibold">Add tickets</h3>
          <p className="text-sm text-muted-foreground">
            Secure Your Spot: Ticketing Options for Your Event
          </p>
        </div>
        <div className="mt-1">
          <Ticket size={40} color="gray" />
        </div>
      </div>

      <CardList
        items={tickets}
        onDelete={handleDelete}
        addButtonText={'+ Add New Ticket'}
        renderCard={(item, idx, onEdit, onDelete) => (
          <TicketCard
            ticket={item}
            index={idx}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
        renderForm={(item, idx, onSave, onCancel) => (
          <TicketForm
            initial={item ?? undefined}
            onSave={(t) => {
              if (idx === null) {
                handleAdd(t);
                onSave(t);
              } else {
                handleUpdate(idx, t);
                onSave(t);
              }
            }}
            onCancel={onCancel}
          />
        )}
        emptyPlaceholder={
          <div className="text-sm text-muted-foreground">No tickets yet</div>
        }
        adding={adding}
        setAdding={setAdding}
      />

      <div className="flex justify-between pt-6">
        <Button height="35px" variant="gray" onClick={back}>
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={
            saveTickets.isPending || adding || (!adding && !form.tickets.length)
          }
          aria-disabled={!form.tickets?.length}>
          {saveTickets.isPending ? 'Saving...' : 'Save & Continue'}
        </Button>
      </div>
    </div>
  );
}

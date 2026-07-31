import React from 'react';
import { useFormContext } from '@/src/context/event-context';
import { Button } from '@shared/ui';
import EventMediaSection from './details/EventMediaSection';
import SummarySection from './details/SummarySection';
import DescriptionSection from './details/DescriptionSection';
import CollaboratorsSection from './details/CollaboratorSection';
import { useSaveEventDetails } from '@/src/services/mockEventHooks';
import { serializeFormToDetailsPayload } from '@/src/lib/event-serializer';

export default function DetailsStep() {
  const { form, setError, next, back, setField } = useFormContext();
  const mutation = useSaveEventDetails();

  const validateStep = () => {
    let ok = true;

    // media required
    if (!form.media || (Array.isArray(form.media) && form.media.length === 0)) {
      setError('media', 'Please upload at least one image.');
      ok = false;
    }

    // summary required + length limit
    if (!form.summary || form.summary.trim() === '') {
      setError('summary', 'Summary is required.');
      ok = false;
    } else if ((form.summary ?? '').length > 140) {
      setError('summary', 'Summary must be 140 characters or fewer.');
      ok = false;
    }

    return ok;
  };

  const onNext = () => {
    if (!validateStep()) return;

    const payload = serializeFormToDetailsPayload(form);

    mutation.mutate(payload, {
      onSuccess: (data) => {
        if (data && data.result.eventId) {
          setField('eventId', data.result.eventId); // cast because eventId might not be in FormData type
        }

        // move to next step only on success
        next();
      },
      onError: (err: any) => {
        // If server returns field-level errors, map them to setError
        const serverErrors = err?.response?.data?.errors;
        if (serverErrors && typeof serverErrors === 'object') {
          Object.keys(serverErrors).forEach((k) => {
            setError(k as any, serverErrors[k]);
          });
        } else {
          // fallback: set a generic error on top-level
          setError(
            'eventSave',
            'Unable to save event details. Please try again.',
          );
        }
      },
    });
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <EventMediaSection />
      <SummarySection />
      <DescriptionSection />
      <CollaboratorsSection />

      <div className="flex justify-between gap-2 pt-2">
        <Button variant="gray" height="35px" onClick={back}>
          Back
        </Button>
        <Button height="35px" onClick={onNext} disabled={mutation.isPending}>
          {mutation.isPending ? 'Saving...' : 'Save & Continue'}
        </Button>
      </div>
    </div>
  );
}

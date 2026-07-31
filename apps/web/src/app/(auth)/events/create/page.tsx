'use client';

/**
 * Now uses the real multi-step Event creation flow (matching Angular's
 * create-event module exactly: Event Info -> Details -> Tickets ->
 * Promo Codes -> Publish) instead of the simplified single-page form.
 * All underlying API hooks have been swapped for mock equivalents
 * (see mockEventHooks.ts) -- same UI, same flow, no backend calls.
 *
 * Fixed: this page previously required localStorage's 'isBusinessView'
 * flag to equal '1', calling notFound() otherwise -- but that flag is
 * never set by default in either the logged-in or logged-out state, so
 * this page always 404'd for everyone. Removed the gate to match the
 * sibling Post-a-Casting and List-a-Venue pages, neither of which has
 * this restriction.
 */

import MultiStepForm from '@/src/components/events/create/MultiStepForm';
import { FormProvider } from '@/src/context/event-context';

export default function CreateEventPage() {
  return (
    <FormProvider>
      <div className="p-6">
        <MultiStepForm />
      </div>
    </FormProvider>
  );
}

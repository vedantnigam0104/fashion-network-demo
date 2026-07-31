// app/events/create/[id]/page.tsx
'use client';

/**
 * Fixed: same isBusinessView gate bug as the create-new page (see that
 * file's comment) -- removed for the same reason, so editing an event
 * no longer 404s for everyone.
 */

import MultiStepForm from '@/src/components/events/create/MultiStepForm';
import { FormProvider } from '@/src/context/event-context';
import EventLoader from '@/src/components/events/EventLoader';

export default function EditEventPage() {
  return (
    <FormProvider>
      <EventLoader>
        <div className="p-6">
          <MultiStepForm />
        </div>
      </EventLoader>
    </FormProvider>
  );
}

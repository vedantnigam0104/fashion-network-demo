// app/events/create/[id]/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import MultiStepForm from '@/src/components/events/create/MultiStepForm';
import { FormProvider } from '@/src/context/event-context';
import EventLoader from '@/src/components/events/EventLoader';
import LogoLoader from '@/src/components/LogoLoader';

export default function EditEventPage() {
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const isBusiness = localStorage.getItem('isBusinessView');
    if (isBusiness !== '1') {
      notFound();
    } else {
      setIsChecking(false);
    }
  }, []);

  if (isChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LogoLoader />
      </div>
    );
  }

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

'use client';

import React from 'react';
import { STEP_TITLES, useFormContext } from '@/src/context/event-context';
import EventInfoStep from './EventInfoStep';
import DetailsStep from './DetailsStep';
import TicketsStep from './TicketsStep';
import PublishStep from './PublishStep';
import PromoCodesStep from './PromoCodesStep';
import { Button } from '@shared/ui';

function StepHeader() {
  const { current, jump, form } = useFormContext();

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Create Event</h2>
          <p className="max-w-xl text-sm text-muted-foreground">
            Plan and Organize Your Event with Ease: Create Your Event Details
            Here
          </p>
        </div>
        <nav className="flex w-full select-none items-center justify-center gap-3 whitespace-nowrap">
          {STEP_TITLES.map((title, i) => {
            const active = i === current;
            const completed = i < current;

            return (
              <React.Fragment key={title}>
                <Button
                  variant="ghost"
                  onClick={
                    // i > current ? () => {} : () => jump(i)
                    () => jump(i)
                  }
                  aria-current={active ? 'step' : undefined}
                  aria-disabled={i > current}
                  className="flex flex-col items-center justify-center px-1 py-0.5 focus:outline-none">
                  <span
                    className={
                      'text-sm font-medium transition-colors ' +
                      (active
                        ? 'font-semibold'
                        : completed
                          ? 'text-gray-500'
                          : 'text-gray-500')
                    }>
                    {title}
                  </span>
                </Button>

                {/* chevron separator except after last */}
                {i < STEP_TITLES.length - 1 && (
                  <svg
                    className="h-4 w-4 text-gray-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden>
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
      <div className="mt-3 flex w-full justify-center gap-1">
        <div className="mt-2 flex w-1/3 justify-between">
          {STEP_TITLES.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded transition-all ${
                i <= current
                  ? 'bg-gray-600 dark:bg-gray-200'
                  : 'bg-gray-200 dark:bg-gray-600'
              } ${i < STEP_TITLES.length - 1 ? 'mr-1.5' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function StepSlot() {
  const { current } = useFormContext();
  switch (current) {
    case 0:
      return <EventInfoStep />;
    case 1:
      return <DetailsStep />;
    case 2:
      return <TicketsStep />;
    case 3:
      return <PromoCodesStep />;
    case 4:
      return <PublishStep />;
    default:
      return null;
  }
}

export default function MultiStepForm() {
  return (
    <div className="mx-auto w-full p-6">
      <StepHeader />

      <div className="mt-6p-6">
        <div className="min-h-[320px]">
          <StepSlot />
        </div>
      </div>
    </div>
  );
}

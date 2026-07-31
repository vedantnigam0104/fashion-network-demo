'use client';

// src/components/form/steps/EventInfoStep.tsx
import React, { useEffect } from 'react';
import { useFormContext } from '@/src/context/event-context';
import { Button, Checkbox, Label } from '@shared/ui';
import TopFields from './event-info/TopSection';
import LocationSection from './event-info/LocationSection';
import DateTimePicker from './event-info/DateTimePicker';
import { mapServerErrorsToForm } from '@/src/lib/error-mapper';
import { serializeFormToInfoPayload } from '@/src/lib/event-serializer';
import { useSaveEventInfo } from '@/src/services/mockEventHooks';
import Cookies from 'js-cookie';
import TimezoneSelect from './event-info/TimezoneSelect';
import { useParams, useRouter } from 'next/navigation';

export default function EventInfoStep() {
  const router = useRouter();
  const params = useParams();
  const { form, errors, setError, next, setField } = useFormContext();
  const userToken = Cookies.get('UserToken')
    ? JSON.parse(Cookies.get('UserToken')!)?.result.userId
    : '';
  let hasSetField = false;

  const saveEventInfo = useSaveEventInfo();

  useEffect(() => {
    if (!hasSetField) {
      // setField('organiser', userToken);
      setField('organiser', 'Testing business name');
      hasSetField = true;
    }
  }, [userToken]);

  const validateStep = (): boolean => {
    let ok = true;

    if (!form.title || form.title.trim().length < 3) {
      setError('title', 'Title must be at least 3 characters');
      ok = false;
    }
    if (!form.venue || form.venue.trim().length === 0) {
      setError('venue', 'Venue is required');
      ok = false;
    }
    if (!form.city || form.city.trim().length === 0) {
      setError('city', 'City is required');
      ok = false;
    }
    if (!form.country || form.country.trim().length === 0) {
      setError('country', 'Country is required');
      ok = false;
    }
    if (!form.zip || form.zip.trim().length === 0) {
      setError('zip', 'Zip Code is required');
      ok = false;
    }

    if (!form.timeZone || form.timeZone.trim().length === 0) {
      setError('timeZone', 'Timezone is required');
      ok = false;
    }

    if (!form.startDate) {
      setError('startDate', 'Start Date is required.');
      ok = false;
    }

    if (!form.endDate) {
      setError('endDate', 'End Date is required.');
      ok = false;
    }

    if (!form.startTime) {
      setError('startTime', 'Start Time is required.');
      ok = false;
    }

    if (!form.endTime) {
      setError('endTime', 'End Time is required.');
      ok = false;
    }

    // validate start/end dates if provided
    if (form.startDate && form.endDate) {
      const start = toDateTime(form.startDate, form.startTime);
      const end = toDateTime(form.endDate, form.endTime);
      if (start && end && end < start) {
        setError('endDate', 'End date/time cannot be before start date/time');
        ok = false;
      }
    }

    return ok;
  };

  const onNext = () => {
    // clear previous top-level save errors
    setError('eventSave', undefined);

    if (!validateStep()) return;

    const payload = serializeFormToInfoPayload(form);

    saveEventInfo.mutate(payload, {
      onSuccess: (res: any) => {
        const id = res?.result?.eventId ?? res?.result?.eventDetails?.eventId;
        if (id && !params.id) {
          setField('eventId', id);
          router.push(`/events/create/${id}`);
          return;
        } else {
          next();
        }
      },
      onError: (err: any) => {
        const serverErrors =
          err?.response?.data?.errors ?? err?.response?.data ?? null;
        if (serverErrors && typeof serverErrors === 'object') {
          mapServerErrorsToForm(serverErrors, setError);
        } else {
          setError('eventSave', 'Unable to save event info. Please try again.');
        }
      },
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <TopFields userId={userToken} />
      <LocationSection />
      <div>
        <Label>Event Start Date & Time *</Label>
        <DateTimePicker
          date={form.startDate}
          onDateChange={(d) => setField('startDate', d)}
          time={form.startTime}
          onTimeChange={(t) => setField('startTime', t)}
          timeClassName="bg-white dark:bg-[#242526]"
        />
        <div className="mt-2 flex items-center gap-2">
          <Checkbox
            id="displayStartTime"
            checked={!!form.displayStartTime}
            onCheckedChange={(v) => setField('displayStartTime', !!v)}
          />
          <label htmlFor="displayStartTime" className="text-sm">
            Display start time.
            <span className="text-muted-foreground">
              (Attendees will be able to see the event's start time.)
            </span>
          </label>
        </div>
        <div className="flex justify-between">
          {errors.startDate ? (
            <p className="mt-1 text-sm text-red-500">{errors.startDate}</p>
          ) : (
            <div />
          )}
          {errors.startTime ? (
            <p className="ml-4 mt-1 text-sm text-red-500">{errors.startTime}</p>
          ) : null}
          <div />
        </div>
      </div>
      <div>
        <Label>Event End Date & Time *</Label>
        <DateTimePicker
          date={form.endDate}
          onDateChange={(d) => setField('endDate', d)}
          time={form.endTime}
          onTimeChange={(t) => setField('endTime', t)}
          timeClassName="bg-white dark:bg-[#242526]"
          fromDate={form.startDate}
        />
        <div className="mt-2 flex items-center gap-2">
          <Checkbox
            id="displayEndTime"
            checked={!!form.displayEndTime}
            onCheckedChange={(v) => setField('displayEndTime', !!v)}
          />
          <label htmlFor="displayEndTime" className="text-sm">
            Display start time.
            <span className="text-muted-foreground">
              (Attendees will be able to see the event's end time.)
            </span>
          </label>
        </div>
        <div className="flex justify-between">
          {errors.endDate ? (
            <p className="mt-1 text-sm text-red-500">{errors.endDate}</p>
          ) : (
            <div />
          )}
          {errors.endTime ? (
            <p className="ml-4 mt-1 text-sm text-red-500">{errors.endTime}</p>
          ) : null}
          <div />
        </div>
      </div>
      <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-2">
        <TimezoneSelect
          onChange={(tz) => setField('timeZone', tz)}
          value={form.timeZone}
          errors={errors.timeZone}
        />
        <div className="w-full"></div>
      </div>
      <div className="flex justify-between gap-2 pt-2">
        <Button
          variant="gray"
          height="35px"
          onClick={() => router.push('/events')}>
          Cancel
        </Button>
        <Button onClick={onNext} disabled={saveEventInfo.isPending}>
          {saveEventInfo.isPending ? 'Saving...' : 'Save & Continue'}
        </Button>
      </div>
    </div>
  );
}

/**
 * Helpers to convert stored date + time into a JS Date for comparison.
 * Accepts startDate/endDate stored as either Date or ISO string (YYYY-MM-DD).
 */
function toYMDString(d?: Date | string | null) {
  if (!d) return '';
  if (typeof d === 'string') return d;
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function toDateTime(
  dateValue?: Date | string | null,
  timeStr?: string,
): Date | null {
  if (!dateValue) return null;
  const datePart = toYMDString(dateValue);
  const timePart = timeStr ? convertAmPmTo24(timeStr) : '00:00';
  const iso = `${datePart}T${timePart}:00`;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d;
}

function convertAmPmTo24(t: string): string {
  // expects "12:00 AM", "1:00 PM", etc
  const match = t.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return '00:00';
  let hh = parseInt(match[1], 10);
  const mm = match[2];
  const ampm = match[3].toUpperCase();
  if (ampm === 'AM') {
    if (hh === 12) hh = 0;
  } else {
    if (hh !== 12) hh += 12;
  }
  return `${String(hh).padStart(2, '0')}:${mm}`;
}

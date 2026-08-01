import { useState, useCallback } from 'react';

const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

interface MutationOptions<T> {
  onSuccess?: (res: T) => void;
  onError?: (err: unknown) => void;
}

/**
 * Minimal mock of react-query's useMutation, matching the subset of
 * its interface actually used across the Event creation step
 * components (.mutate, .mutateAsync, .isPending) -- lets every step
 * component keep its existing call sites (mutate(payload, {onSuccess}),
 * await mutateAsync(payload)) completely unchanged. Only the import
 * source (@shared/query -> this file) needs to change per component.
 */
function useMockMutation<TResult = any>(buildResult: (payload: any) => TResult) {
  const [isPending, setIsPending] = useState(false);

  const mutateAsync = useCallback(
    async (payload: any) => {
      setIsPending(true);
      await delay();
      setIsPending(false);
      return buildResult(payload);
    },
    [buildResult],
  );

  const mutate = useCallback(
    (payload: any, options?: MutationOptions<TResult>) => {
      mutateAsync(payload)
        .then((res) => options?.onSuccess?.(res))
        .catch((err) => options?.onError?.(err));
    },
    [mutateAsync],
  );

  return { mutate, mutateAsync, isPending };
}
const EVENT_STORAGE_KEY = 'event-drafts';

function getStoredEvents() {
  if (typeof window === 'undefined') return {};

  try {
    return JSON.parse(
      localStorage.getItem(EVENT_STORAGE_KEY) || '{}',
    );
  } catch {
    return {};
  }
}

function saveStoredEvent(eventId: number, data: any) {
  if (typeof window === 'undefined') return;

  const events = getStoredEvents();

  events[eventId] = {
    ...(events[eventId] || {}),
    ...data,
  };

  localStorage.setItem(
    EVENT_STORAGE_KEY,
    JSON.stringify(events),
  );
}

function getStoredEvent(eventId: number) {
  return getStoredEvents()[eventId];
}

export function useSaveEventInfo() {
  return useMockMutation((payload) => {
    const eventId =
      payload?.eventId ?? Date.now();

    saveStoredEvent(eventId, {
      eventDetails: payload,
    });

    return {
      success: true,
      result: {
        eventId,
        ...payload,
      },
    };
  });
}

export function useSaveEventDetails() {
  return useMockMutation((payload) => {
    const eventId = payload.eventId;

    saveStoredEvent(eventId, {
      eventDetails: {
        ...(getStoredEvent(eventId)?.eventDetails || {}),
        ...payload,
      },
    });

    return {
      success: true,
      result: {
        eventId,
        ...payload,
      },
    };
  });
}
export function useSaveTickets() {
  return useMockMutation((payload) => ({
    success: true,
    result: { ticketId: `local-ticket-${Date.now()}`, ...payload },
  }));
}

export function useApplyPromoCode() {
  return useMockMutation((payload) => ({
    success: true,
    result: { promoId: `local-promo-${Date.now()}`, ...payload },
  }));
}

export function usePublishEvent() {
  return useMockMutation((payload) => ({ success: true, result: payload }));
}

/**
 * Mock query matching react-query's {data, isLoading, isError, refetch}
 * shape, for the Edit Event flow (EventLoader.tsx). Returns a
 * reasonably populated mock event so editing an existing event has
 * something real to show, rather than an empty form.
 */
export function useGetEventById(_id: number) {
  const stored = getStoredEvent(_id);

  if (stored) {
    return {
      data: {
        success: true,
        result: stored,
      },
      isLoading: false,
      isError: false,
      refetch: () => {},
    };
  }

  const mockResult = {
    eventDetails: {

      eventTitle: 'FW26 Runway Show — Paris Fashion Week',

      summary: 'A showcase of the FW26 collection during Paris Fashion Week.',

      organiser: 'Atelier Lumière',

      eventType: 'RUNWAY_SHOW',

      eventCategory: 'Fashion',

      eventTags: ['Runway', 'Couture'],

      venue: 'Grand Palais',

      addressLine: '3 Avenue du Général Eisenhower',

      location: { city: 'Paris', state: '', country: 'France', zipcode: '75008' },

      startDate: new Date().toISOString(),

      endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),

      displayStartTime: true,

      displayEndTime: true,

      timeZone: 'CET',

      description: 'Full event description goes here.',

      eventStatus: 'DRAFT',

    },

    eventMedia: { mediaDetails: [] },

    eventsTickets: { ticketDetails: [] },

    promoCodes: { promoDetails: [] },

    eventCollaborators: { collaboratorDetails: [] },
  };

  return {
    data: { success: true, result: mockResult },
    isLoading: false,
    isError: false,
    refetch: () => {},
  };
}

let mockMediaCounter = 0;

export function useAddUserMedia() {
  return useMockMutation((payload: { file: File; mediaType?: string }) => {
    mockMediaCounter += 1;
    return {
      success: true,
      result: {
        mediaDetails: {
          mediaId: mockMediaCounter,
          originalMediaName: payload.file?.name ?? 'upload',
          mediaType: payload.mediaType ?? payload.file?.type ?? 'image/png',
          urls: {
            // No backend -- shows the actual selected file via a local
            // object URL, same pattern used across the rest of the app
            // (Add Project, Business Portal gallery, etc).
            origSrc: payload.file ? URL.createObjectURL(payload.file) : '',
          },
        },
      },
    };
  });
}

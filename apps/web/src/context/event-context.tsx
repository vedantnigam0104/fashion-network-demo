/* eslint-disable @typescript-eslint/no-dynamic-delete */
'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

export type Ticket = {
  id: number;
  type: 'PAID' | 'FREE' | 'DONATION';
  name: string;
  quantity: number;
  price?: number;
  taxPercent?: number;
  coverFees?: boolean;
  salesStartDate?: string;
  salesStartTime?: string;
  salesEndDate?: string;
  salesEndTime?: string;
  active?: boolean;
};

export type Promo = {
  id: number;
  code: string;
  discountAmount?: number | null;
  discountPercent?: number | null;
  limit?: string;
  promoLimitValue?: number;
  applyTo?: string;
  active?: boolean;
  startDate?: string;
  endDate?: string;
};

export type FormData = {
  eventId: number;
  title?: string;
  shortDescription?: string;

  organiser?: string;
  type?: string;
  category?: string;
  tags?: string[];

  venue?: string;
  street?: string;
  city?: string;
  state?: string;
  country?: string;
  zip?: string;

  startDate?: string;
  startTime?: string;
  displayStartTime?: boolean;
  endDate?: string;
  endTime?: string;
  displayEndTime?: boolean;
  timeZone?: string;

  ticketsCount?: number;
  ticketPrice?: number;
  promoCodes?: string[];
  publishNow?: boolean;

  media?: {
    id?: number;
    file?: File | undefined;
    url?: string;
    name?: string;
    size?: number;
    coverImage?: boolean; // true if this is the cover image
    mediaCategory?: 'BANNER' | 'DESCRIPTION';
    mediaType?: 'IMAGE' | 'VIDEO';
  }[];

  summary?: string;
  description?: string;
  collaborators?: { id: string; name: string }[];

  tickets: Ticket[];
  promos?: Promo[];

  // a single draft object for the promo form being edited
  promoDraft?: Promo | undefined;
  // optional map to hold promo-draft-specific field errors (if you want)
  promoDraftErrors?: Partial<Record<string, string>> | undefined;
};

type TouchedState = Partial<Record<keyof FormData | string, boolean>>;
type ErrorState = Partial<Record<keyof FormData | string, string | undefined>>;

type FormContextType = {
  current: number;
  form: FormData;
  touched: TouchedState;
  errors: ErrorState;
  setField: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
  setTouched: (field: keyof FormData | string, value: boolean) => void;
  setError: (field: keyof FormData | string, message?: string) => void;
  hydrate: (e: any) => any;
  next: () => void;
  back: () => void;
  jump: (index: number) => void;
};

const STEP_TITLES = [
  'Event Info',
  'Details',
  'Tickets',
  'Promo Codes',
  'Publish',
] as const;
export { STEP_TITLES };

const FormContext = createContext<FormContextType | null>(null);

export function useFormContext() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useFormContext must be used within FormProvider');
  return ctx;
}

export function FormProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<number>(0);

  const [form, setForm] = useState<FormData>({
    eventId: 0,
    title: '',
    shortDescription: '',

    organiser: '',
    type: undefined,
    category: undefined,
    tags: [],

    venue: '',
    street: '',
    city: '',
    state: '',
    country: '',
    zip: '',

    startDate: '',
    startTime: '07:00 PM',
    displayStartTime: false,
    endDate: '',
    endTime: '10:00 PM',
    displayEndTime: false,
    timeZone: '',

    ticketsCount: undefined,
    ticketPrice: undefined,
    promoCodes: [],
    publishNow: false,

    media: [],
    summary: '',
    description: '',
    collaborators: [],

    tickets: [],
    promos: [],

    promoDraft: undefined,
    promoDraftErrors: undefined,
  });

  const [touched, setTouchedState] = useState<TouchedState>({});
  const [errors, setErrorsState] = useState<ErrorState>({});

  const setField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrorsState((prev) => ({ ...prev, [field]: undefined }));
  };

  const setTouched = (field: keyof FormData | string, value: boolean) => {
    setTouchedState((prev) => ({ ...prev, [field]: value }));
  };

  const setError = (field: keyof FormData | string, message?: string) => {
    setErrorsState((prev) => ({ ...prev, [field]: message }));
  };

  const hydrate = useCallback((data: Partial<FormData>) => {
    // Map server promo payloads to our form-promos shape
    const serverPromoList: any[] = (data as any).promoCodes?.promoDetails;

    const mappedPromos =
      Array.isArray(serverPromoList) && serverPromoList.length > 0
        ? serverPromoList.map((p: any) => {
            const offerType = (p?.promoOfferType ?? '')
              .toString()
              .toUpperCase();
            const offerValue = p?.promoOfferValue ?? null;

            const promo: Partial<Promo> = {
              id: typeof p?.promoId === 'number' ? p.promoId : 0,
              code: p?.promoName ?? '',
              // set numeric fields based on server type:
              discountAmount:
                offerType === 'FIXED_RATE'
                  ? typeof offerValue === 'number'
                    ? offerValue
                    : Number(offerValue) || 0
                  : null,
              discountPercent:
                offerType === 'PERCENTAGE'
                  ? typeof offerValue === 'number'
                    ? offerValue
                    : Number(offerValue) || 0
                  : null,
              limit: p?.promoUsageLimit ?? p?.limit ?? 'UNLIMITED',
              applyTo: p?.appliedToAll === true ? 'UNLIMITED' : 'NAME',
              active: !!p?.active,
              ...(p?.ticketId !== undefined ? { ticketId: p.ticketId } : {}),
              startDate: p?.startDate ?? undefined,
              endDate: p?.endDate ?? undefined,
            };

            return promo as Promo;
          })
        : undefined;
        console.log({mappedPromos, serverPromoList, data});
        

    setForm((prev) => {
      // Merge top-level fields from `data` into the existing form
      const merged = { ...prev, ...data } as FormData;

      // if we have mappedPromos, set them explicitly (don't overwrite other fields if not present)
      if (mappedPromos !== undefined) {
        // ensure the form key used is `promos` (you named it `promos` in your FormData)
        (merged as any).promos = mappedPromos;
      }

      return merged;
    });

    // clear errors for hydrated fields
    setErrorsState((prev) => {
      const next = { ...prev };
      if (data) {
        Object.keys(data).forEach((k) => {
          // remove top-level errors that correspond to hydrated keys
          delete next[k];
        });
      }
      // also clear promoDraft specific errors — they might be stale after hydrate
      delete next['promoDraft'];
      delete next['promoDraftErrors'];
      return next;
    });
  }, []);

  const next = () => setCurrent((s) => Math.min(STEP_TITLES.length - 1, s + 1));
  const back = () => setCurrent((s) => Math.max(0, s - 1));
  const jump = (index: number) => {
    if (index < 0 || index >= STEP_TITLES.length) return;
    setCurrent(index);
  };

  const value = useMemo(
    () => ({
      current,
      form,
      touched,
      errors,
      setField,
      setTouched,
      setError,
      next,
      back,
      jump,
      hydrate,
    }),
    [current, form, touched, errors],
  );

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
}

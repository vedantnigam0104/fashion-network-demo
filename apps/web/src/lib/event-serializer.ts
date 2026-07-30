import { formatFullDate, formatDateTimeForApi } from './date-utils';
import type {
  FormData,
  Ticket as TicketType,
  Promo as PromoType,
} from '@/src/context/event-context';

export type SaveEventDetailsPayload = {
  eventDetails: any;
  eventMedia?: any;
  eventCollaborators?: any;
  eventsTickets?: any;
  promoCodes?: any;
  eventId?: number;
};

export type SaveTicketsPayload = {
  eventDetails: any;
  eventMedia?: any;
  eventCollaborators?: any;
  eventsTickets: any;
  promoCodes?: any;
  eventId?: number;
};

export type SavePromoPayload = {
  eventDetails: any;
  eventMedia?: any;
  eventCollaborators?: any;
  eventsTickets?: any;
  promoCodes: any;
  eventId?: number;
};

export type SetErrorFn = (field: string, msg?: string) => void;

export function serializeFormToInfoPayload(form: FormData) {
  const tags = Array.isArray(form.tags) ? form.tags : [];

  const location = {
    country: typeof form.country === 'string' ? form.country : '',
    city: typeof form.city === 'string' ? form.city : '',
    state: typeof form.state === 'string' ? form.state : '',
    zipcode: typeof form.zip === 'string' ? form.zip : '',
  };

  const startDateTime = formatDateTimeForApi(
    form.startDate ?? null,
    form.startTime ?? '',
  );
  const endDateTime = formatDateTimeForApi(
    form.endDate ?? null,
    form.endTime ?? '',
  );

  const payload = {
    eventTitle: typeof form.title === 'string' ? form.title : '',
    organiser: typeof form.organiser === 'string' ? form.organiser : '',
    eventType: typeof form.type === 'string' ? form.type : '',
    eventCategory: typeof form.category === 'string' ? form.category : '',
    eventTags: tags,
    location,
    venue: typeof form.venue === 'string' ? form.venue : '',
    addressLine: typeof form.street === 'string' ? form.street : '',
    displayStartTime: !!form.displayStartTime,
    displayEndTime: !!form.displayEndTime,
    timeZone: typeof form.timeZone === 'string' ? form.timeZone : 'UTC',
    summary: typeof form.summary === 'string' ? form.summary : '',
    description: typeof form.description === 'string' ? form.description : '',
    eventSource: 'TRENDSAPIO',
    eventStatus: 'DRAFT',
    eventId: (form as any).eventId ?? 0,
    startDateTime,
    endDateTime,
  };

  return { eventDetails: payload };
}

function buildEventDetails(form: FormData) {
  const tags = Array.isArray(form.tags) ? form.tags : [];
  const location = {
    city: form.city ?? '',
    state: form.state ?? '',
    country: form.country ?? '',
    zipcode: form.zip ?? '',
  };

  const startDateDisplay = formatFullDate(form.startDate ?? null);
  const endDateDisplay = formatFullDate(form.endDate ?? null);
  const startDateTime = formatDateTimeForApi(
    form.startDate ?? null,
    form.startTime ?? '',
  );
  const endDateTime = formatDateTimeForApi(
    form.endDate ?? null,
    form.endTime ?? '',
  );

  // organiserDetails - static per TODO (copy from CURL)
  const organiserDetails = {
    userId: 478609,
    profileUrl: null,
    displayName:
      typeof form.organiser === 'string' && form.organiser.length
        ? form.organiser
        : 'Akshat Panchal',
    firstName: 'Akshat',
    lastName: 'Panchal',
  };

  return {
    eventId: (form as any).eventId ?? 0,
    eventOwnerId: organiserDetails.userId,
    eventTitle: form.title ?? '',
    organiser: typeof form.organiser === 'string' ? form.organiser : '',
    eventType: form.type ?? '',
    eventCategory: form.category ?? '',
    eventTags: tags,
    location,
    venue: form.venue ?? '',
    startDate: startDateDisplay,
    startDateTime,
    startTime: form.startTime ?? '',
    endDate: endDateDisplay,
    endDateTime,
    endTime: form.endTime ?? '',
    displayStartTime: !!form.displayStartTime,
    displayEndTime: !!form.displayEndTime,
    timeZone: form.timeZone ?? '',
    summary: form.summary ?? '',
    addressLine: form.street ?? '',
    description: form.description ?? '',
    eventSource: 'TRENDSAPIO',
    eventStatus: 'DRAFT',
    organiserDetails,
  };
}

/**
 * buildEventMedia - replaces mocked media builder
 *
 * Iterates over form.media (if present) and returns array of mediaDetails objects in the shape
 * backend expects:
 * {
 *   mediaId: number, // 0 for new items
 *   url: string,
 *   mediaCategory: 'BANNER' | 'DESCRIPTION',
 *   mediaType: 'IMAGE' | 'VIDEO',
 *   coverImage: boolean
 * }
 *
 * Rules:
 * - If mediaCategory present on item, use it; otherwise fallback to 'BANNER'.
 * - If mediaType present, use it; otherwise infer video by URL pattern (youtube/vimeo) else 'IMAGE'.
 * - Skip items without a usable url.
 * - If no item has coverImage true, mark the first IMAGE item (or the first item) as cover.
 */
function buildEventMedia(form: FormData) {
  const raw = Array.isArray(form.media) ? (form.media as any[]) : [];
  if (raw.length === 0) return [];

  const youtubePattern =
    /youtube\.com|youtu\.be|vimeo\.com|^https?:\/\/(www\.)?youtube\.com|^https?:\/\/youtu\.be/i;

  const list = raw
    .map((m) => {
      const url = typeof m?.url === 'string' ? m.url.trim() : '';
      if (!url) return null;

      const mediaCategory =
        m?.mediaCategory === 'DESCRIPTION' || m?.mediaCategory === 'BANNER'
          ? m.mediaCategory
          : // default heuristics: if item has flag from description UI, use DESCRIPTION (not present by default)
            ((m?.mediaCategory as any) ?? 'BANNER');

      let mediaType = (m?.mediaType as string | undefined) ?? undefined;
      if (!mediaType) {
        mediaType = youtubePattern.test(url) ? 'VIDEO' : 'IMAGE';
      }

      return {
        mediaId: 0,
        url,
        mediaCategory,
        mediaType,
        coverImage: !!m?.coverImage,
      };
    })
    .filter(Boolean) as {
    mediaId: number;
    url: string;
    mediaCategory: 'BANNER' | 'DESCRIPTION';
    mediaType: 'IMAGE' | 'VIDEO';
    coverImage: boolean;
  }[];

  if (list.length === 0) return [];

  // If nobody is cover, mark first IMAGE or first as cover
  if (!list.some((x) => x.coverImage)) {
    const firstImageIdx = list.findIndex((x) => x.mediaType === 'IMAGE');
    const idxToCover = firstImageIdx >= 0 ? firstImageIdx : 0;
    list[idxToCover].coverImage = true;
  }

  return list;
}

function buildCollaborators(form: FormData) {
  // TODO: keep static collaborator details per curl until collaborator API is available
  if (form.collaborators && (form.collaborators as any[]).length > 0) {
    return (form.collaborators as any[]).map((c: any) => ({
      id: c.id ?? c.userId ?? null,
      userId: c.userId ?? c.id ?? null,
      emailId: c.email ?? c.emailId ?? null,
      firstName: c.firstName ?? c.fname ?? '',
      lastName: c.lastName ?? c.lname ?? '',
      displayName:
        c.displayName ?? `${c.firstName ?? ''} ${c.lastName ?? ''}`.trim(),
      profileType: null,
      pictureURL: c.pictureURL ?? null,
      joiningAs: null,
      location: c.location ?? {
        country: '',
        zipcode: '',
        location: '',
        utc_offset_minutes: 0,
      },
    }));
  }

  // fallback static collaborator as in curl
  return [
    {
      id: 3413,
      userId: 3413,
      emailId: 'satuu0011@gmail.com',
      firstName: 'Satu',
      lastName: 'kumar',
      displayName: 'Satu kumar',
      profileType: null,
      pictureURL: null,
      joiningAs: null,
      location: {
        country: 'Nepal',
        zipcode: '',
        location: 'Kathmandu , Bagmati Province',
        utc_offset_minutes: 345,
      },
    },
  ];
}

function buildMediaDetails(form: FormData) {
  const all = Array.isArray(form.media) ? (form.media as any[]) : [];

  return all.map((m) => {
    const mediaId = typeof m.id === 'number' ? m.id : 0;
    const mediaCategory = (m.mediaCategory ?? 'BANNER').toUpperCase();
    const mediaType = (m.mediaType ?? 'IMAGE').toUpperCase();
    const containsUploadedURL = m.url?.split('800x800/');
    const mediaURL = m.url.includes('800x800/')
      ? containsUploadedURL![containsUploadedURL!.length - 1]
      : m.url;

    return {
      mediaId,
      mediaCategory,
      url: mediaURL ?? '',
      mediaType,
      coverImage: mediaCategory === 'DESCRIPTION' ? false : !!m.coverImage,
    };
  });
}

export function serializeFormToDetailsPayload(form: FormData) {
  const eventDetails = buildEventDetails(form);
  const mediaDetails = buildMediaDetails(form);
  const collaboratorDetails = buildCollaborators(form);

  return {
    eventDetails,
    eventMedia: { eventId: (form as any).eventId ?? 0, mediaDetails },
    eventCollaborators: { collaboratorDetails },
    eventsTickets: {
      eventId: (form as any).eventId ?? 0,
      ticketDetails: (form.tickets ?? []) as TicketType[],
    },
    promoCodes: {
      eventId: (form as any).eventId ?? 0,
      promoDetails: (form.promos ?? []) as PromoType[],
    },
    eventId: (form as any).eventId ?? 0,
  };
}

export function serializeFormToTicketsPayload(
  form: FormData,
): SaveTicketsPayload {
  const eventDetails = buildEventDetails(form);
  const mediaDetails = buildMediaDetails(form);
  const collaboratorDetails = buildCollaborators(form);

  // map tickets to server expected shape
  const ticketDetails = form.tickets.map((t: TicketType) => ({
    ticketId: t.id ?? 0,
    ticketName: t.name,
    ticketQuantity: t.quantity,
    ticketPrice: t.price ?? 0,
    tax: t.taxPercent ?? 0,
    eventTicketType: t.type,
    salesStartDateTime: formatDateTimeForApi(
      t.salesStartDate ?? null,
      t.salesStartTime ?? '',
    ),
    salesEndDateTime: formatDateTimeForApi(
      t.salesEndDate ?? null,
      t.salesEndTime ?? '',
    ),
    active: !!t.active,
    coverFees: !!t.coverFees,
  }));

  return {
    eventDetails,
    eventMedia: { eventId: form.eventId ?? 0, mediaDetails },
    eventCollaborators: {
      eventId: form.eventId ?? 0,
      collaboratorDetails,
    },
    eventsTickets: { eventId: form.eventId ?? 0, ticketDetails },
    promoCodes: {
      eventId: form.eventId ?? 0,
      promoDetails: (form.promos ?? []) as PromoType[],
    },
    eventId: form.eventId ?? 0,
  };
}

export function serializeFormToPromoPayload(form: FormData): SavePromoPayload {
  const eventDetails = buildEventDetails(form);
  const mediaDetails = buildMediaDetails(form);
  const collaboratorDetails = buildCollaborators(form);

  // map promos to expected server shape
  // assume promo object in form.promos has fields compatible with server mapping
  const promoDetails = (form.promos ?? []).map((p: PromoType) => ({
    promoId: p.id ?? 0,
    ticketId: (p as any).ticketId ?? 0,
    promoName: p.code,
    promoUsageLimit: p.limit ?? 'UNLIMITED',
    promoLimitValue: p.promoLimitValue ?? 1,
    promoOfferType:
      p.discountPercent !== null && p.discountPercent !== undefined
        ? 'PERCENTAGE'
        : 'FIXED_RATE',
    promoOfferValue: p.discountPercent ?? p.discountAmount ?? 0,
    active: !!p.active,
  }));

  return {
    eventDetails,
    eventMedia: { eventId: (form as any).eventId ?? 0, mediaDetails },
    eventCollaborators: {
      eventId: (form as any).eventId ?? 0,
      collaboratorDetails,
    },
    eventsTickets: {
      eventId: (form as any).eventId ?? 0,
      ticketDetails: (form.tickets ?? []) as TicketType[],
    },
    promoCodes: { eventId: (form as any).eventId ?? 0, promoDetails },
    eventId: (form as any).eventId ?? 0,
  };
}

/* eslint-disable @typescript-eslint/prefer-for-of */
import { SetErrorFn } from './event-serializer';
import { FormData, Promo, Ticket } from '@/src/context/event-context';

export function mapServerErrorsToForm(serverErrors: any, setError: SetErrorFn) {
  if (!serverErrors || typeof serverErrors !== 'object') return;
  Object.keys(serverErrors).forEach((key) => {
    const msg = serverErrors[key];
    if (typeof msg === 'string') setError(key, msg);
    else if (Array.isArray(msg)) setError(key, msg.join(', '));
    else setError(key, JSON.stringify(msg));
  });
}

const MEDIA_PREFIX =
  typeof process !== 'undefined' && process.env.NEXT_PUBLIC_MEDIA_URL
    ? String(`${process.env.NEXT_PUBLIC_MEDIA_URL}/800x800`).replace(/\/+$/, '')
    : '';

export function pad2(n: number) {
  return String(n).padStart(2, '0');
}

function parseApiDateToYMD(dateStr?: string | null): string {
  if (!dateStr) return '';
  const isoLike = dateStr.match(/^(\d{4})\/(\d{2})\/(\d{2})/);
  if (isoLike) return `${isoLike[1]}-${isoLike[2]}-${isoLike[3]}`;
  const d = new Date(dateStr);
  if (!Number.isNaN(d.getTime())) {
    const yyyy = d.getFullYear();
    const mm = pad2(d.getMonth() + 1);
    const dd = pad2(d.getDate());
    return `${yyyy}-${mm}-${dd}`;
  }
  return '';
}

function extractTimeFromDateTime(dt?: string | null): string {
  if (!dt) return '';
  const m = dt.match(/\d{1,2}:\d{2}\s*(AM|PM)/i);
  if (m) return m[0].toUpperCase();
  // fallback: try to parse time-like token
  const tokens = dt.split(' ');
  for (let i = 0; i < tokens.length; i++) {
    if (/\d{1,2}:\d{2}/.test(tokens[i])) {
      const [hhStr, mm] = tokens[i].split(':');
      const hh = Number(hhStr);
      const ampm = hh >= 12 ? 'PM' : 'AM';
      let hh12 = hh % 12;
      if (hh12 === 0) hh12 = 12;
      return `${String(hh12).padStart(2, '0')}:${mm} ${ampm}`;
    }
  }
  return '';
}

/**
 * Map server response to your FormData partial.
 * The server payload is expected in the shape:
 * { success, result: { eventDetails, eventMedia, eventsTickets, promoCodes, eventCollaborators, eventId } }
 */
export function mapEventApiToForm(apiResponse: any): Partial<FormData> {
  const result = apiResponse?.result ?? apiResponse;
  const details = result?.eventDetails ?? {};
  const mediaArr = result?.eventMedia?.mediaDetails ?? [];
  const ticketsArr = result?.eventsTickets?.ticketDetails ?? [];
  const promosArr = result?.promoCodes?.promoDetails ?? [];
  const collaboratorsArr =
    result?.eventCollaborators?.collaboratorDetails ?? [];

  const mappedMedia =
    Array.isArray(mediaArr) && mediaArr.length > 0
      ? mediaArr.map((m: any) => {
          const urlRel = m.url ?? m.origSrc ?? '';
          const url = urlRel
            ? MEDIA_PREFIX
              ? `${MEDIA_PREFIX}/${String(urlRel).replace(/^\/+/, '')}`
              : String(urlRel)
            : '';
          return {
            id: m.mediaId,
            // server items do not include a client File, so keep undefined (not null)
            file: undefined,
            url,
            name: m.originalMediaName ?? '',
            size: undefined as number | undefined,
            // keep these optional flags for UI
            uploading: false,
            error: null as string | null,
            serverMeta: {
              mediaType: m.mediaType ?? undefined,
              origSrc: m.url ?? m.origSrc ?? undefined,
              originalMediaName: m.originalMediaName ?? undefined,
            },
          };
        })
      : [];

  const mappedTickets: Ticket[] = Array.isArray(ticketsArr)
    ? ticketsArr.map((t: any) => ({
        id: t.ticketId,
        type: (t.eventTicketType ?? 'PAID') as Ticket['type'],
        name: t.ticketName ?? '',
        quantity: t.ticketQuantity ?? 0,
        price: t.ticketPrice ?? undefined,
        taxPercent: t.tax ?? undefined,
        coverFees: !!t.coverFees,
        salesStartDate: t.salesStartDateTime
          ? parseApiDateToYMD(t.salesStartDateTime)
          : '',
        salesStartTime: t.salesStartDateTime
          ? extractTimeFromDateTime(t.salesStartDateTime)
          : '',
        salesEndDate: t.salesEndDateTime
          ? parseApiDateToYMD(t.salesEndDateTime)
          : '',
        salesEndTime: t.salesEndDateTime
          ? extractTimeFromDateTime(t.salesEndDateTime)
          : '',
        active: !!t.active,
      }))
    : [];

  // promosArr -> FormData.promos (array)
  const mappedPromos: Promo[] = Array.isArray(promosArr)
    ? promosArr.map((p: any) => ({
        id: p.promoId,
        code: p.promoName ?? '',
        discountAmount:
          p.promoOfferType === 'AMOUNT' ? (p.promoOfferValue ?? null) : null,
        discountPercent:
          p.promoOfferType === 'PERCENTAGE'
            ? (p.promoOfferValue ?? null)
            : null,
        limit: p.promoUsageLimit ?? '',
        applyTo: p.ticketId ? String(p.ticketId) : (p.applyTo ?? ''),
        active: !!p.active,
        startDate: p.startDate ?? '',
        endDate: p.endDate ?? '',
      }))
    : [];

  const mappedCollaborators =
    Array.isArray(collaboratorsArr) && collaboratorsArr.length > 0
      ? collaboratorsArr.map((c: any) => ({
          id: String(c.userId ?? c.id ?? ''),
          name:
            c.displayName ?? `${c.firstName ?? ''} ${c.lastName ?? ''}`.trim(),
        }))
      : [];

  const mapped: Partial<FormData> = {
    title: details.eventTitle ?? '',
    shortDescription: details.summary ?? '',
    organiser:
      details.organiser ?? details?.organiserDetails?.displayName ?? '',
    type: details.eventType ?? '',
    category: details.eventCategory ?? '',
    tags: Array.isArray(details.eventTags) ? details.eventTags : [],
    venue: details.venue ?? '',
    street: details.addressLine ?? '',
    city: details.location?.city ?? '',
    state: details.location?.state ?? '',
    country: details.location?.country ?? '',
    zip: details.location?.zipcode ?? '',
    startDate: parseApiDateToYMD(details.startDate ?? details.startDateTime),
    startTime: extractTimeFromDateTime(
      details.startDateTime ?? details.startTime,
    ),
    displayStartTime: !!details.displayStartTime,
    endDate: parseApiDateToYMD(details.endDate ?? details.endDateTime),
    endTime: extractTimeFromDateTime(details.endDateTime ?? details.endTime),
    displayEndTime: !!details.displayEndTime,
    timeZone: details.timeZone ?? '',
    summary: details.summary ?? '',
    description: details.description ?? '',
    publishNow:
      details.eventStatus === 'PUBLISH' || details.eventStatus === 'PUBLISHED',
    media: mappedMedia,
    tickets: mappedTickets,
    promos: mappedPromos,
    promoDraft: undefined,
    collaborators: mappedCollaborators,
    eventId: result?.eventId ?? details?.eventId ?? 0,
  };

  return mapped;
}

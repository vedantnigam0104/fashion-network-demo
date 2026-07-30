// src/lib/date-utils.ts
export function formatFullDate(dateLike?: string | Date | null): string {
  if (!dateLike) return '';
  const d = typeof dateLike === 'string' ? new Date(dateLike) : dateLike;
  // Example: Monday, 06 October, 2025
  const weekday = d.toLocaleDateString('en-US', { weekday: 'long' });
  const day = String(d.getDate()).padStart(2, '0');
  const month = d.toLocaleDateString('en-US', { month: 'long' });
  const year = d.getFullYear();
  return `${weekday}, ${day} ${month}, ${year}`;
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export function formatDateForApiYMD(d?: string | Date | null) {
  if (!d) return '';
  const dt = typeof d === 'string' ? new Date(d) : d;
  const y = dt.getFullYear();
  const m = pad2(dt.getMonth() + 1);
  const day = pad2(dt.getDate());
  return `${y}/${m}/${day}`; // YYYY/MM/DD
}

/**
 * timeStr expected to be in "hh:mm AM" / "hh:mm PM" or "HH:mm"
 * returns "YYYY/MM/DD hh:mm AM/PM" for API startDateTime/endDateTime
 */
export function formatDateTimeForApi(
  dateLike?: string | Date | null,
  timeStr?: string,
): string {
  if (!dateLike) return '';

  const dt = typeof dateLike === 'string' ? new Date(dateLike) : dateLike;
  const yyyy = dt.getFullYear();
  const mm = pad2(dt.getMonth() + 1);
  const dd = pad2(dt.getDate());
  const dateYMD = `${yyyy}/${mm}/${dd}`;

  // default time -> 12:00 AM (midnight) or choose 00:00 AM? Use 00:00 AM
  let hours = 0;
  let minutes = 0;
  let ampm = 'AM';

  if (timeStr && typeof timeStr === 'string' && timeStr.trim()) {
    // if already includes AM/PM
    const ampmMatch = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (ampmMatch) {
      const hh = Number(ampmMatch[1]);
      const mmPart = Number(ampmMatch[2]);
      // normalize to 12-hour for display, but ensure two-digit hour below
      hours = hh % 12 === 0 ? 12 : hh; // keep as given
      minutes = mmPart;
      ampm = ampmMatch[3].toUpperCase();
      // If user passed a 24h hour mistakenly but also with AM/PM, we accept it.
    } else {
      // assume timeStr is 24h "HH:mm" or "H:mm"
      const parts = timeStr.split(':');
      const hh = Number(parts[0] ?? 0);
      const mmPart = Number(parts[1] ?? 0);
      // convert to 12-hour with am/pm
      ampm = hh >= 12 ? 'PM' : 'AM';
      let hh12 = hh % 12;
      if (hh12 === 0) hh12 = 12;
      hours = hh12;
      minutes = mmPart;
    }
  } else {
    // fallback to 12:00 AM
    hours = 12;
    minutes = 0;
    ampm = 'AM';
  }

  // Ensure hours and minutes are two digits. If hours is 3 -> '03'
  const hhStr = pad2(hours);
  const mmStr = pad2(minutes);

  return `${dateYMD} ${hhStr}:${mmStr} ${ampm}`;
}

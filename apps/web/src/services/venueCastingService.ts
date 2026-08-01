const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export interface Venue {
  id: string;
  name: string;
  image: string;
  cover: string;
  gallery: string[];
  type: string;
  city: string;
  location: string;
  description: string;
  capacity: number;
  pricePerDay: number;
  rating: number;
  reviewCount: number;
  amenities: string[];
  verified: boolean;
  featured: boolean;
  priceRangeLabel: string;
  years: number;
  website: string;
  teamSize: number;
  featuresList: string[];
  capacities: {
    label: string;
    value: string;
    icon: string;
  }[];
  reviews: {
    id: string;
    name: string;
    initials: string;
    date: string;
    meta: string;
    rating: number;
    bullets: string[];
  }[];
}

const LOCAL_STORAGE_KEY = 'published-venues';

export function getPublishedVenues(): Venue[] {
  if (typeof window === 'undefined') return [];

  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to read published venues:', error);
    return [];
  }
}

export function savePublishedVenue(venue: Venue) {
  if (typeof window === 'undefined') return;

  try {
    const existing = getPublishedVenues();

    existing.unshift(venue);

    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify(existing),
    );
  } catch (error) {
    console.error('Failed to save venue:', error);
  }
}

export const venueService = {
  getVenues: async (): Promise<Venue[]> => {
    await delay();

    const res = await fetch('/assets/json/venues-full.json');

    const jsonVenues: Venue[] = await res.json();

    const publishedVenues = getPublishedVenues();

    return [...publishedVenues, ...jsonVenues];
  },

  getVenueById: async (id: string): Promise<Venue | null> => {
    await delay();

    const res = await fetch('/assets/json/venues-full.json');

    const jsonVenues: Venue[] = await res.json();

    const publishedVenues = getPublishedVenues();

    const allVenues = [...publishedVenues, ...jsonVenues];

    return allVenues.find((v) => v.id === id) ?? null;
  },
};

// The Casting type/service that used to live here has moved to
// castingNewService.ts, which matches Angular's castings-new module
// (the real, active casting implementation) instead of the old
// simplified model.

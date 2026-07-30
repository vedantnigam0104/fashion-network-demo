/**
 * landingService.ts
 *
 * Mock service layer for the pre-authentication landing experience.
 * Every method returns a Promise and simulates network latency, so
 * swapping this out for real API calls later requires no changes to
 * the components that consume it — only this file changes.
 *
 * Data source: static JSON under /public/assets/json/*.json (no
 * backend, no database, works fully offline for demo purposes).
 */

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

async function loadJson<T>(path: string): Promise<T> {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to load mock data: ${path}`);
  return res.json() as Promise<T>;
}

export interface Designer {
  id: string;
  name: string;
  title: string;
  location: string;
  avatar: string;
  cover: string;
  followers: number;
  rating: number;
  tags: string[];
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  location: string;
  avatar: string;
  rating: number;
  reviews: number;
  priceRange: string;
}

export interface Model {
  id: string;
  name: string;
  category: string;
  location: string;
  avatar: string;
  height: string;
  agency: string;
}

export interface Venue {
  id: string;
  name: string;
  location: string;
  capacity: number;
  image: string;
  priceFrom: number;
}

export interface FashionEvent {
  id: string;
  name: string;
  date: string;
  location: string;
  image: string;
  attendees: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface PlatformStat {
  label: string;
  value: number;
  suffix: string;
}

export interface Faq {
  q: string;
  a: string;
}

export const landingService = {
  getDesigners: async (): Promise<Designer[]> => {
    await delay();
    return loadJson<Designer[]>('/assets/json/designers.json');
  },
  getVendors: async (): Promise<Vendor[]> => {
    await delay();
    return loadJson<Vendor[]>('/assets/json/vendors.json');
  },
  getModels: async (): Promise<Model[]> => {
    await delay();
    return loadJson<Model[]>('/assets/json/models.json');
  },
  getVenues: async (): Promise<Venue[]> => {
    await delay();
    return loadJson<Venue[]>('/assets/json/venues.json');
  },
  getEvents: async (): Promise<FashionEvent[]> => {
    await delay();
    return loadJson<FashionEvent[]>('/assets/json/events.json');
  },
  getTestimonials: async (): Promise<Testimonial[]> => {
    await delay();
    return loadJson<Testimonial[]>('/assets/json/testimonials.json');
  },
  getStatsAndFaqs: async (): Promise<{ stats: PlatformStat[]; faqs: Faq[] }> => {
    await delay();
    return loadJson('/assets/json/landing-meta.json');
  },
};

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
}

export interface Casting {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  image: string;
  category: string;
  location: string;
  remote: boolean;
  type: string;
  compensation: string;
  deadline: string;
  postedDate: string;
  description: string;
  requirements: string[];
  applicants: number;
  featured: boolean;
}

export const venueService = {
  getVenues: async (): Promise<Venue[]> => {
    await delay();
    const res = await fetch('/assets/json/venues-full.json');
    return res.json();
  },
  getVenueById: async (id: string): Promise<Venue | null> => {
    await delay();
    const res = await fetch('/assets/json/venues-full.json');
    const all: Venue[] = await res.json();
    return all.find((v) => v.id === id) ?? null;
  },
};

export const castingService = {
  getCastings: async (): Promise<Casting[]> => {
    await delay();
    const res = await fetch('/assets/json/castings-full.json');
    return res.json();
  },
  getCastingById: async (id: string): Promise<Casting | null> => {
    await delay();
    const res = await fetch('/assets/json/castings-full.json');
    const all: Casting[] = await res.json();
    return all.find((c) => c.id === id) ?? null;
  },
};

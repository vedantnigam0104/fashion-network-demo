const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));
const STORAGE_KEY = 'trendsapio_business_portals';

export interface BusinessPortal {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  cover: string;
  category: string;
  description: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  status: 'PUBLISH' | 'DRAFT';
  gallery: string[];
  rating: number;
  reviewCount: number;
}

async function loadSeed(): Promise<BusinessPortal[]> {
  const res = await fetch('/assets/json/business-portals.json');
  return res.json();
}

function loadOverlay(): BusinessPortal[] | null {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveOverlay(portals: BusinessPortal[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(portals));
}

export const businessPortalService = {
  getPortals: async (): Promise<BusinessPortal[]> => {
    await delay();
    const overlay = loadOverlay();
    if (overlay) return overlay;
    const seed = await loadSeed();
    saveOverlay(seed);
    return seed;
  },
  getPortalById: async (id: string): Promise<BusinessPortal | null> => {
    const all = await businessPortalService.getPortals();
    return all.find((p) => p.id === id) ?? null;
  },
  savePortal: async (portal: BusinessPortal): Promise<BusinessPortal> => {
    await delay(300);
    const all = await businessPortalService.getPortals();
    const exists = all.some((p) => p.id === portal.id);
    const next = exists ? all.map((p) => (p.id === portal.id ? portal : p)) : [portal, ...all];
    saveOverlay(next);
    return portal;
  },
  deletePortal: async (id: string): Promise<void> => {
    await delay(200);
    const all = await businessPortalService.getPortals();
    saveOverlay(all.filter((p) => p.id !== id));
  },
};

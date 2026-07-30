/**
 * profileService.ts
 *
 * Mock service for the demo Creator Profile view. Same architecture as
 * landingService.ts / feedService.ts — async, simulated latency, local
 * JSON keyed by id.
 */

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export interface PortfolioItem {
  id: string;
  image: string;
  title: string;
}

export interface CreatorProfile {
  id: string;
  name: string;
  title: string;
  location: string;
  avatar: string;
  cover: string;
  followers: number;
  following: number;
  projects: number;
  about: string;
  skills: string[];
  portfolio: PortfolioItem[];
}

let cache: Record<string, CreatorProfile> | null = null;

async function loadAll(): Promise<Record<string, CreatorProfile>> {
  if (cache) return cache;
  const res = await fetch('/assets/json/creator-profiles.json');
  if (!res.ok) throw new Error('Failed to load mock profiles');
  cache = await res.json();
  return cache as Record<string, CreatorProfile>;
}

export const profileService = {
  getProfileById: async (id: string): Promise<CreatorProfile | null> => {
    await delay();
    const all = await loadAll();
    return all[id] ?? null;
  },
};

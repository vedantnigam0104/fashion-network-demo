const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export interface EventItem {
  id: string;
  name: string;
  image: string;
  date: string;
  location: string;
  organizer: string;
  organizerLogo: string;
  description: string;
  attendees: number;
  price: string;
  category: string;
}

export const eventService = {
  getEvents: async (): Promise<EventItem[]> => {
    await delay();
    const res = await fetch('/assets/json/events-full.json');
    return res.json();
  },
  getEventById: async (id: string): Promise<EventItem | null> => {
    await delay();
    const res = await fetch('/assets/json/events-full.json');
    const all: EventItem[] = await res.json();
    return all.find((e) => e.id === id) ?? null;
  },
};

export interface CollabItem {
  id: string;
  title: string;
  author: { id: string; name: string; avatar: string };
  image: string;
  images: string[];
  type: string;
  category: string;
  description: string;
  roles: string[];
  location: string;
  remote: boolean;
  status: 'PUBLISH' | 'PAST_COLLAB';
  postDate: string;
}

const COLLAB_OVERLAY_KEY = 'trendsapio_collabs_overlay';
const COLLAB_POSTED_KEY = 'trendsapio_collabs_posted';

function readOverlay(): Record<string, Partial<CollabItem> & { deleted?: boolean }> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(COLLAB_OVERLAY_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function writeOverlay(overlay: Record<string, Partial<CollabItem> & { deleted?: boolean }>) {
  if (typeof window !== 'undefined') window.localStorage.setItem(COLLAB_OVERLAY_KEY, JSON.stringify(overlay));
}
function readPosted(): CollabItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(COLLAB_POSTED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function writePosted(posted: CollabItem[]) {
  if (typeof window !== 'undefined') window.localStorage.setItem(COLLAB_POSTED_KEY, JSON.stringify(posted));
}

export const collabMockService = {
  getCollabs: async (): Promise<CollabItem[]> => {
    await delay();
    const res = await fetch('/assets/json/collabs-full.json');
    const seed: CollabItem[] = await res.json();
    const overlay = readOverlay();
    const posted = readPosted();
    return [...posted, ...seed]
      .filter((c) => !overlay[c.id]?.deleted)
      .map((c) => (overlay[c.id] ? { ...c, ...overlay[c.id] } : c));
  },
  getCollabById: async (id: string): Promise<CollabItem | null> => {
    const all = await collabMockService.getCollabs();
    return all.find((c) => c.id === id) ?? null;
  },
  deleteCollab: (id: string) => {
    const overlay = readOverlay();
    overlay[id] = { ...overlay[id], deleted: true };
    writeOverlay(overlay);
  },
  deactivateCollab: (id: string) => {
    const overlay = readOverlay();
    overlay[id] = { ...overlay[id], status: 'PAST_COLLAB' };
    writeOverlay(overlay);
  },
  publishCollab: (collab: CollabItem) => {
    const posted = readPosted();
    writePosted([collab, ...posted]);
  },
  updateCollab: (collab: CollabItem) => {
    // Locally-posted collabs are stored in full and can be replaced
    // directly; seed collabs from the JSON file are read-only, so
    // edits to those go through the overlay instead.
    const posted = readPosted();
    if (posted.some((p) => p.id === collab.id)) {
      writePosted(posted.map((p) => (p.id === collab.id ? collab : p)));
    } else {
      const overlay = readOverlay();
      overlay[collab.id] = { ...overlay[collab.id], ...collab };
      writeOverlay(overlay);
    }
  },
};

export interface NetworkPerson {
  id: string;
  name: string;
  title: string;
  avatar: string;
  followers?: number;
  mutualConnections?: number;
}

export const networkService = {
  getConnections: async (): Promise<NetworkPerson[]> => {
    await delay();
    const res = await fetch('/assets/json/creator-profiles.json');
    const all = await res.json();
    return Object.values(all)
      .filter((p: any) => p.id !== 'demo-user')
      .slice(0, 5)
      .map((p: any) => ({ id: p.id, name: p.name, title: p.title, avatar: p.avatar, followers: p.followers }));
  },
  getSubscribers: async (): Promise<NetworkPerson[]> => {
    await delay();
    const res = await fetch('/assets/json/creator-profiles.json');
    const all = await res.json();
    return Object.values(all)
      .filter((p: any) => p.id !== 'demo-user')
      .slice(2, 8)
      .map((p: any) => ({ id: p.id, name: p.name, title: p.title, avatar: p.avatar, followers: p.followers }));
  },
  getSuggestions: async (): Promise<NetworkPerson[]> => {
    await delay();
    const res = await fetch('/assets/json/feed-sidebar.json');
    const data = await res.json();
    return data.suggestions.map((s: any) => ({
      id: s.id,
      name: s.name,
      title: s.title,
      avatar: s.avatar,
      mutualConnections: s.mutualConnections,
    }));
  },
};
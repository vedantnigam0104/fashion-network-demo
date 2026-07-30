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
  type: string;
  category: string;
  description: string;
  roles: string[];
  location: string;
  remote: boolean;
  status: 'PUBLISH' | 'PAST_COLLAB';
}

export const collabMockService = {
  getCollabs: async (): Promise<CollabItem[]> => {
    await delay();
    const res = await fetch('/assets/json/collabs-full.json');
    return res.json();
  },
  getCollabById: async (id: string): Promise<CollabItem | null> => {
    await delay();
    const res = await fetch('/assets/json/collabs-full.json');
    const all: CollabItem[] = await res.json();
    return all.find((c) => c.id === id) ?? null;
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

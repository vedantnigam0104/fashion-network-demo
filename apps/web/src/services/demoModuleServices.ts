const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

/* ------------------------------- Explore -------------------------------- */

export interface ExploreEntry {
  id: string;
  name: string;
  title: string;
  location: string;
  avatar: string;
  followers: number;
}

export const exploreService = {
  search: async (query: string): Promise<ExploreEntry[]> => {
    await delay(200);
    const res = await fetch('/assets/json/creator-profiles.json');
    const all = await res.json();
    const list: ExploreEntry[] = Object.values(all).map((p: any) => ({
      id: p.id,
      name: p.name,
      title: p.title,
      location: p.location,
      avatar: p.avatar,
      followers: p.followers,
    }));
    if (!query.trim()) return list.filter((p) => p.id !== 'demo-user');
    const q = query.toLowerCase();
    return list.filter(
      (p) =>
        p.id !== 'demo-user' &&
        (p.name.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)),
    );
  },
};

/* -------------------------------- Jobs ----------------------------------- */

// Jobs now live in jobsNewService.ts (a dedicated, Angular-faithful
// rebuild matching the real jobs module structure) instead of here.

/* ---------------------------- Notifications ------------------------------ */

export interface NotificationEntry {
  id: string;
  type: string;
  actor: { id: string; name: string; avatar: string };
  message: string;
  timestamp: string;
  read: boolean;
  actionable: boolean;
}

export const notificationMockService = {
  getNotifications: async (): Promise<NotificationEntry[]> => {
    await delay(200);
    const res = await fetch('/assets/json/notifications.json');
    return res.json();
  },
};

/**
 * feedService.ts
 *
 * Mock service layer for the post-authentication dashboard feed (demo
 * mode only). Same pattern as landingService.ts: async, simulated
 * latency, local JSON — swap the internals for real API calls later
 * without touching any component.
 */

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

async function loadJson<T>(path: string): Promise<T> {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to load mock data: ${path}`);
  return res.json() as Promise<T>;
}

export interface FeedComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
}

export interface FeedPost {
  id: string;
  author: { id: string; name: string; title: string; avatar: string };
  image: string;
  caption: string;
  tags: string[];
  likes: number;
  comments: FeedComment[];
  timestamp: string;
}

export interface SuggestedPerson {
  id: string;
  name: string;
  title: string;
  avatar: string;
  mutualConnections: number;
}

export interface TrendingTopic {
  id: string;
  tag: string;
  posts: number;
}

export interface SidebarEvent {
  id: string;
  name: string;
  date: string;
  attendees: number;
}

export interface FeedSidebarData {
  suggestions: SuggestedPerson[];
  trending: TrendingTopic[];
  upcomingEvents: SidebarEvent[];
}

export const feedService = {
  getPosts: async (): Promise<FeedPost[]> => {
    await delay();
    return loadJson<FeedPost[]>('/assets/json/feed-posts.json');
  },
  getSidebar: async (): Promise<FeedSidebarData> => {
    await delay();
    return loadJson<FeedSidebarData>('/assets/json/feed-sidebar.json');
  },
};

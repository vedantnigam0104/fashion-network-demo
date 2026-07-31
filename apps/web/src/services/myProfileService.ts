const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export interface MyProfile {
  name: string;
  title: string;
  location: string;
  avatar: string;
  cover: string;
  about: string;
  skills: string[];
  followers: number;
  following: number;
  projects: number;
}

const STORAGE_KEY = 'trendsapio_my_profile';

const DEFAULT_PROFILE: MyProfile = {
  name: 'Alex Morgan',
  title: 'Creative Professional',
  location: 'New York, US',
  avatar: '/images/about-us/about-us-2.jpg',
  cover: '/images/about-us/about-banner.jpg',
  about:
    'Fashion creative building a portfolio on THREADWIRE. Open to collaborations, castings, and new projects.',
  skills: ['Styling', 'Art Direction'],
  followers: 1240,
  following: 86,
  projects: 6,
};

export const myProfileService = {
  getProfile: async (): Promise<MyProfile> => {
    await delay(200);
    if (typeof window === 'undefined') return DEFAULT_PROFILE;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
      } catch {
        return DEFAULT_PROFILE;
      }
    }
    return DEFAULT_PROFILE;
  },
  saveProfile: async (profile: MyProfile): Promise<MyProfile> => {
    await delay(300);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    }
    return profile;
  },
};

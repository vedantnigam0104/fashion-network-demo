const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Expanded to match Angular's real profile module structure
 * (PublicProfileComponent + UserBioComponent / "Work Credits" tab):
 * Basic Details, Work Preferences, Appearance, and Body Measurements
 * sidebar widgets, plus Education & Employment, Achievements, and a
 * full Work Credits list -- none of which existed in the previous
 * single-page profile.
 */

export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  startYear: number;
  endYear: number | null;
}

export interface EmploymentEntry {
  id: string;
  company: string;
  role: string;
  startYear: number;
  endYear: number | null;
  current: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  year: number;
}

export interface NetworkMember {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  location: string;
}

export interface TalentNetwork {
  id: string;
  name: string;
  type: string;
  visibility: string;
  locations: number;
  averageCredits: string;
  members: NetworkMember[];
}

export interface WorkCredit {
  id: string;
  role: string;
  projectName: string;
  startMonth: number;
  startYear: number;
  endMonth: number | null;
  endYear: number | null;
  present: boolean;
  projectUrl: string;
  description: string;
}

export interface PendingCredit {
  id: string;
  direction: 'incoming' | 'outgoing';
  status: 'pending' | 'verified' | 'declined';
  projectName: string;
  role: string;
  // The other party: who gave/requested this credit relative to you.
  personId: string;
  personName: string;
  personAvatar: string;
}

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

  // Basic Details widget
  gender: string;
  age: number;
  memberSince: string;

  // Work Preferences widget
  jobTypes: string[];
  industries: string[];

  // Appearance widget
  height: string;
  hairColor: string;
  eyeColor: string;
  build: string;

  // Body Measurements widget
  bust: string;
  waist: string;
  hips: string;
  shoeSize: string;

  // Education & Employment widget
  education: EducationEntry[];
  employment: EmploymentEntry[];

  // Achievements widget
  achievements: Achievement[];

  // Work Credits tab
  credits: WorkCredit[];
  pendingCredits: PendingCredit[];

  // Network tab
  networks: TalentNetwork[];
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

  gender: 'Prefer not to say',
  age: 27,
  memberSince: '2024',

  jobTypes: ['Full-time', 'Freelance'],
  industries: ['Editorial', 'Runway', 'Commercial'],

  height: "5'9\"",
  hairColor: 'Brown',
  eyeColor: 'Hazel',
  build: 'Athletic',

  bust: '34"',
  waist: '26"',
  hips: '36"',
  shoeSize: 'US 8',

  education: [
    { id: 'ed1', school: 'Parsons School of Design', degree: 'BFA, Fashion Design', startYear: 2016, endYear: 2020 },
  ],
  employment: [
    { id: 'em1', company: 'Atelier Lumière', role: 'Junior Stylist', startYear: 2021, endYear: null, current: true },
    { id: 'em2', company: 'Maison Verte', role: 'Styling Assistant', startYear: 2020, endYear: 2021, current: false },
  ],

  achievements: [
    { id: 'ach1', title: 'Rising Star Award', issuer: 'NY Fashion Guild', year: 2023 },
  ],

  credits: [
    {
      id: 'cr1',
      role: 'Stylist',
      projectName: 'FW26 Runway Show — Paris Fashion Week',
      startMonth: 1,
      startYear: 2027,
      endMonth: 1,
      endYear: 2027,
      present: false,
      projectUrl: 'https://ateliers-lumiere.com/fw26',
      description: 'Led on-set styling for the full runway collection across fittings and show day.',
    },
  ],

  pendingCredits: [
    {
      id: 'pc1',
      direction: 'incoming',
      status: 'pending',
      projectName: 'Spring Lookbook — Editorial Shoot',
      role: 'Hair & Makeup',
      personId: 'u3',
      personName: 'Sofia Marchetti',
      personAvatar: '/images/about-us/our-vision-2.jpg',
    },
  ],

  networks: [
    {
      id: 'net1',
      name: 'Tailors',
      type: 'Tailors',
      visibility: 'On Request',
      locations: 18,
      averageCredits: '50-59',
      members: [
        { id: 'nm1', name: 'Maria Alvarez', handle: 'maria', avatar: '/images/about-us/our-vision-2.jpg', location: 'Chandigarh, India' },
        { id: 'nm2', name: 'Wen Zhao', handle: 'wen.zhao', avatar: '/images/about-us/our-mission-2.jpg', location: 'Shanghai, China' },
        { id: 'nm3', name: 'Diego Herrera', handle: 'diego.h', avatar: '/images/about-us/about-us-2.jpg', location: 'Madrid, Spain' },
      ],
    },
    {
      id: 'net2',
      name: 'Models',
      type: 'Models',
      visibility: 'On Request',
      locations: 0,
      averageCredits: '--',
      members: [],
    },
  ],
};

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export function getMonthName(month: number): string {
  return MONTH_NAMES[(month - 1 + 12) % 12] ?? '';
}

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

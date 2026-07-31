const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export interface CastingRoleLanguage {
  language: string;
  proficiency: string;
}

export interface CastingRole {
  id: string;
  roleTitle: string;
  roleTitleType: string;
  gender: string;
  ageRangeFrom: number;
  ageRangeTo: number;
  roleDescription: string;
  roleSkillsGenres: string[];
  languages: CastingRoleLanguage[];
  fixedRate: string;
  estimatedTime: string;
  requiredMedia: string;
  ethnicity: string;
  accentDialect: string;
  nudity: string;
  otherBenefits: string;
  remoteOpportunity: boolean;
}

export interface Casting {
  id: string;
  projectTitle: string;
  productionType: string;
  compensationBudgetDetailsType: string;
  unionMembershipStatus: string[];
  images: string[];
  genresType: string[];
  projectDescription: string;
  productionCompanyName: string;
  companyLogo: string;
  location: string;
  remoteOpportunity: boolean;
  listingPostDateStr: string;
  listingExpirationDateStr: string;
  isExpired: boolean;
  compensationDetails: string;
  roles: CastingRole[];
}

export interface Applicant {
  id: string;
  displayName: string;
  userId: string;
  profilePicture: string;
  location: string;
  country: string;
  professionalTitle: string;
  roleId: string;
}

// -- local persistence (no backend) --------------------------------------
const APPLIED_KEY = 'trendsapio_casting_applied_roles';
const SAVED_KEY = 'trendsapio_casting_saved';
const DRAFTS_KEY = 'trendsapio_casting_drafts';
const POSTED_KEY = 'trendsapio_casting_posted';

function readSet(key: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeSet(key: string, values: string[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(values));
}

function readList<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const APPLICANT_POOL: Omit<Applicant, 'roleId'>[] = [
  { id: 'u1', displayName: 'Elena Voss', userId: 'elena.voss', profilePicture: '/images/about-us/about-us-2.jpg', location: 'New York', country: 'US', professionalTitle: 'Runway Model' },
  { id: 'u3', displayName: 'Sofia Marchetti', userId: 'sofia.marchetti', profilePicture: '/images/about-us/our-vision-2.jpg', location: 'Milan', country: 'IT', professionalTitle: 'Fitting Model' },
  { id: 'u5', displayName: 'Nadia Petrova', userId: 'nadia.petrova', profilePicture: '/images/about-us/our-mission-2.jpg', location: 'Paris', country: 'FR', professionalTitle: 'Editorial Stylist' },
  { id: 'u7', displayName: 'Kenji Watanabe', userId: 'kenji.watanabe', profilePicture: '/images/about-us/our-mission-2.jpg', location: 'Tokyo', country: 'JP', professionalTitle: 'Commercial Model' },
];

export const castingNewService = {
  getCastings: async (): Promise<Casting[]> => {
    await delay();
    const res = await fetch('/assets/json/castings-full.json');
    const seed: Casting[] = await res.json();
    const drafts = readList<Casting>(DRAFTS_KEY);
    const posted = readList<Casting>(POSTED_KEY);
    return [...posted, ...seed, ...drafts.map((d) => ({ ...d, isDraft: true }))] as Casting[];
  },
  getCastingById: async (id: string): Promise<Casting | null> => {
    const all = await castingNewService.getCastings();
    return all.find((c) => c.id === id) ?? null;
  },
  getRole: (casting: Casting, roleId: string): CastingRole | null =>
    casting.roles.find((r) => r.id === roleId) ?? null,

  // Applicants (mocked per-role from a shared pool)
  getApplicantsForCasting: (casting: Casting): Applicant[] =>
    casting.roles.flatMap((role, i) =>
      APPLICANT_POOL.filter((_, idx) => (idx + i) % 2 === 0).map((a) => ({ ...a, roleId: role.id })),
    ),

  // Saved
  getSavedIds: (): string[] => readSet(SAVED_KEY),
  toggleSave: (id: string): string[] => {
    const current = readSet(SAVED_KEY);
    const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    writeSet(SAVED_KEY, next);
    return next;
  },

  // Applied (tracked per role id)
  getAppliedRoleIds: (): string[] => readSet(APPLIED_KEY),
  markApplied: (roleId: string): string[] => {
    const current = readSet(APPLIED_KEY);
    const next = current.includes(roleId) ? current : [...current, roleId];
    writeSet(APPLIED_KEY, next);
    return next;
  },

  // Posting (drafts + posted, session-persisted via localStorage)
  saveDraft: (casting: Casting) => {
    const drafts = readList<Casting>(DRAFTS_KEY);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(DRAFTS_KEY, JSON.stringify([casting, ...drafts]));
    }
  },
  publishCasting: (casting: Casting) => {
    const posted = readList<Casting>(POSTED_KEY);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(POSTED_KEY, JSON.stringify([casting, ...posted]));
    }
  },
};

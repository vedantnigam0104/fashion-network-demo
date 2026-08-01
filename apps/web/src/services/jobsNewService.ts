const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export interface JobListing {
  id: string;
  title: string;
  company: string;
  profileName: string;
  companyLogo: string;
  location: string;
  type: string;
  employmentType: string;
  remote: boolean;
  salary: string;
  posted: string;
  tags: string[];
  skills: string[];
  professionalRoles: string[];
  description: string;
  jobCreator: boolean;
  status: 'published' | 'draft';
}

export interface JobApplicant {
  id: string;
  displayName: string;
  userId: string;
  profilePicture: string;
  location: string;
  professionalTitle: string;
}

const APPLIED_KEY = 'trendsapio_jobs_applied';
const SAVED_KEY = 'trendsapio_jobs_saved';
const POSTED_KEY = 'trendsapio_jobs_posted';
const DRAFTS_KEY = 'trendsapio_jobs_drafts';

function readIds(key: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function writeIds(key: string, ids: string[]) {
  if (typeof window !== 'undefined') window.localStorage.setItem(key, JSON.stringify(ids));
}
function readJobs(key: string): JobListing[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function writeJobs(key: string, jobs: JobListing[]) {
  if (typeof window !== 'undefined') window.localStorage.setItem(key, JSON.stringify(jobs));
}

const APPLICANT_POOL: JobApplicant[] = [
  { id: 'u2', displayName: 'Marcus Lin', userId: 'marcus.lin', profilePicture: '/images/about-us/our-mission-2.jpg', location: 'New York, US', professionalTitle: 'Streetwear Creative Director' },
  { id: 'u6', displayName: 'Jonah Reyes', userId: 'jonah.reyes', profilePicture: '/images/about-us/about-us-2.jpg', location: 'Los Angeles, US', professionalTitle: 'Footwear Designer' },
  { id: 'u9', displayName: 'Théo Laurent', userId: 'theo.laurent', profilePicture: '/images/about-us/about-us-2.jpg', location: 'Paris, FR', professionalTitle: 'Content Creator' },
];

export const jobsNewService = {
  getAllJobs: async (): Promise<JobListing[]> => {
    await delay();
    const res = await fetch('/assets/json/jobs.json');
    const seed: JobListing[] = await res.json();
    const posted = readJobs(POSTED_KEY);
    return [...posted, ...seed];
  },
  getJobById: async (id: string): Promise<JobListing | null> => {
    const all = await jobsNewService.getAllJobs();
    const posted = readJobs(POSTED_KEY);
    const drafts = readJobs(DRAFTS_KEY);
    return [...all, ...posted, ...drafts].find((j) => j.id === id) ?? null;
  },
  getDrafts: (): JobListing[] => readJobs(DRAFTS_KEY),

  getAppliedIds: (): string[] => readIds(APPLIED_KEY),
  applyToJob: (id: string): string[] => {
    const next = Array.from(new Set([...readIds(APPLIED_KEY), id]));
    writeIds(APPLIED_KEY, next);
    return next;
  },

  getSavedIds: (): string[] => readIds(SAVED_KEY),
  toggleSave: (id: string): string[] => {
    const current = readIds(SAVED_KEY);
    const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    writeIds(SAVED_KEY, next);
    return next;
  },

  getApplicants: (): JobApplicant[] => APPLICANT_POOL,

  publishJob: (job: JobListing) => {
    const posted = readJobs(POSTED_KEY);
    writeJobs(POSTED_KEY, [{ ...job, jobCreator: true, status: 'published' }, ...posted.filter((p) => p.id !== job.id)]);
  },
  saveDraft: (job: JobListing) => {
    const drafts = readJobs(DRAFTS_KEY);
    writeJobs(DRAFTS_KEY, [{ ...job, jobCreator: true, status: 'draft' }, ...drafts.filter((d) => d.id !== job.id)]);
  },
  getPostedJobs: (): JobListing[] => readJobs(POSTED_KEY),
};

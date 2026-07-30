export type ApiDateSorting = 'LATEST_DATE_FIRST' | 'OLDER_DATE_FIRST';

export interface CastingSearchRequest {
  startAge: number;
  endAge: number;
  gender: string | null;
  productionTypes: string[];
  remoteOpportunity: boolean | null;
  location: string[]; // array per API
  roleSkillsGenres: string[];
  professionalRoles: string[] | null;
  dateSorting: ApiDateSorting;
  userId?: number; // optional in mock
  unionMembershipStatus: string[] | null;
  compensationType: string[] | null;
  castingHeaderFilter: string | null;
}

export interface CastingSearchResponse {
  castingSearchResultDtoList: {
    castingAuditionDtoList: {
      city: string | null;
      country: string | null;
    }[];
    castingProjectDetailDto: {
      castingProjectDetailId: number;
      projectTitle: string;
      productionType: string | null;
      unionMembershipStatus: string[] | null;
      compensationBudgetDetailsType: string | null; // e.g. "Collaboration"
      listingPostDate: string; // ISO
      listingExpirationDate: string | null; // ISO
      attachFileUrl: string[] | null; // relative image paths
    };
  }[];
  totalCount: number;
  page: number;
  totalPages: number;
  pageSize: number;
}

// --- Your existing types (only the fields used by the UI) -------------------
export type SortKey = ApiDateSorting;
export type TabKey = 'BEST_MATCHES' | 'APPLIED' | 'SAVED';
export type CastBadge =
  | 'MUSIC VIDEO'
  | 'MODELING'
  | 'TV COMMERCIALS'
  | 'PAID'
  | 'UNPAID'
  | 'AFM'
  | 'ACTRA'
  | 'NON UNION'
  | string;
export interface Casting {
  id: string;
  title: string;
  badges: CastBadge[];
  dateISO: string;
  expired: boolean;
  city: string;
  country: string;
  imageUrl: string;
  castingHeaderFilter: CastingHeaderFilter;
}

export type CastingHeaderFilter = unknown; // already in your code

export interface Aud {
  city: string | null;
  country: string | null;
}

export interface FiltersState {
  genders: string[]; // -> API.gender (single or null)
  startAge: number;
  endAge: number;
  remoteOnly: boolean | null; // -> API.remoteOpportunity
  location: string; // -> API.location (array)
  productionTypes: string[]; // -> API.productionTypes
  compensation: string[]; // -> API.compensationType (first or null)
  skills: string[]; // -> API.roleSkillsGenres
  roles: string[]; // -> API.professionalRoles
  unions: string[]; // -> API.unionMembershipStatus
}

export const DEFAULT_FILTERS: FiltersState = {
  genders: [],
  startAge: 16,
  endAge: 100,
  remoteOnly: null,
  location: '',
  productionTypes: [],
  compensation: [],
  skills: [],
  roles: [],
  unions: [],
};

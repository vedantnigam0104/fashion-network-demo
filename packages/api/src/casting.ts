import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';
import { CastingAction, CastingModule } from './enums';

export interface CastingSearchRequest {
  startAge: number;
  endAge: number;
  gender?: string | null;
  productionTypes: string[];
  remoteOpportunity?: boolean | null;
  location: string[];
  roleSkillsGenres: string[];
  professionalRoles?: string[] | null;
  dateSorting: 'LATEST_DATE_FIRST' | 'OLDER_DATE_FIRST';
  userId?: number;
  unionMembershipStatus?: string[] | null;
  compensationType?: string[] | null;
  castingHeaderFilter: string | null;
}

// --- START: UPDATED RESPONSE TYPES ---
// These types now match the JSON response you provided.

interface CastingAuditionDto {
  castingAuditionId: number;
  castingProjectDetailId: number;
  auditionType: string;
  startDate: string | null;
  endDate: string | null;
  startTime: string | null;
  endTime: string | null;
  specialInstruction: string | null;
  username: string | null;
  onlineMeetingLink: string | null;
  roleTitleIds: string[];
  venueName: string | null;
  location: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  zipCode: string | null;
}

interface CastingProjectDetailDto {
  castingProjectDetailId: number;
  projectTitle: string;
  productionType: string | null;
  genresType: string[] | null;
  productionCompanyName: string | null;
  projectDescription: string | null;
  anyContractDetails: string | null;
  attachFileUrl: string[] | null;
  displayDateTime: string | null;
  unionMembershipStatus: string[] | null;
  collaborators: any | null;
  invitedUsers: any | null;
  compensationBudgetDetailsType: string | null;
  compensationBudgetDetailsBase: string | null;
  compensationBudgetDetailsAmount: number | null;
  listingPostDateStr: string;
  listingPostDate: string;
  listingExpirationDateStr: string | null;
  listingExpirationDate: string | null;
  listingExpirationType: string | null;
  userId: number;
  castingProjectStatus: string;
  username: string | null;
  attachmentURL: string | null;
  nonMonetaryBenefits: any[];
  details: {
    amount: string;
    minAmount: string;
    profileURL: string | null;
    expectedHours: string | null;
    otherBenefits: string | null;
    currencySymbol: string | null;
    amountRangeChecked: boolean;
    compensationDetails: string | null;
    collaborationSelected: boolean;
    showBudgetExtraDetails: boolean;
    productionCompanyContact: string | null;
    productionCompanyWebsite: string | null;
  } | null;
}

interface CastingRoleDto {
  castingRoleId: number;
  roleTitle: string;
  roleTitleType: string | null;
  roleDescription: string | null;
  roleSkillsGenres: string[] | null;
  gender: string | null;
  ethnicity: string | null;
  ageRangeFrom: number;
  applicantsCount: number;
  ageRangeTo: number;
  languages: {
    language: {
      language: string;
      proficiency: string;
    }[];
  } | null;
  accessDialect: string | null;
  nudity: string | null;
  remoteOpportunity: boolean;
  portfolioMediaUrl: any | null;
  castingRolesRequirement: any | null;
  nonMonetaryBenefits: any[];
  details: {
    jobTitle: string | null;
    minAmount: string | null;
    expectedHours: string | null;
    otherBenefits: string | null;
    requiredMedia: string | null;
    currencySymbol: string | null;
    amountRangeChecked: boolean;
    compensationDetails: string | null;
    collaborationSelected: boolean;
    compensationBudgetDetailsAmount: string | null;
  } | null;
}

interface CastingRolesRequirementDto {
  castingRolesRequirementId: number;
  castingProjectDetailId: number | null;
  seekingTalentFrom: string | null;
  seekingTalentLocation: string | null;
  seekingTalentCountry: any[];
  username: string | null;
  castingRoleDtos: CastingRoleDto[];
  details: any | null;
}

interface UserViewSettingDto {
  userViewSettingId: number;
  externalId: number;
  notifyOnChange: boolean;
  username: string | null;
  view_type: string;
  userId: number;
  viewSettingModule: string;
  viewSettingSubModule: string | null;
}

interface CastingSearchResultDto {
  castingAuditionDtoList: CastingAuditionDto[];
  castingProjectDetailDto: CastingProjectDetailDto;
  castingRolesRequirementDto: CastingRolesRequirementDto;
  userViewSettingDto: UserViewSettingDto;
  creator: boolean;
}

/**
 * This is the main, top-level response type from the API.
 */
export interface CastingSearchResponse {
  castingSearchResultDtoList: CastingSearchResultDto[];
  totalCount: number;
  page: number;
  totalPages: number;
  pageSize: number;
}

export const searchCastingApi = async (
  body: CastingSearchRequest,
  pageNo = 1,
  pageSize = 10,
): Promise<CastingSearchResponse> => {
  const { data } = await AxiosInstance.post<CastingSearchResponse>(
    `${ApiConstants.getCastingByFilter}?pageSize=${pageSize}&pageNo=${pageNo}`,
    body,
  );
  return data;
};

/**
 * Casting Details — get by id.
 *
 * Angular's real equivalent: `CastingService.getCastingProjectById(id)`,
 * which calls `GET ${getCastingDetails}${id}`. That endpoint constant
 * already existed in `endpoints.ts` on the React side, but no function
 * ever called it — the casting-details page was rendering hardcoded
 * mock data instead. This wires the existing constant up for real.
 */
export interface CastingDetailsResult {
  castingAuditionDtoList: unknown[];
  castingProjectDetailDto: Record<string, unknown>;
  castingRolesRequirementDto: Record<string, unknown>;
  isSaved?: boolean;
  isApplied?: boolean;
  [key: string]: unknown;
}

export interface CastingDetailsResponse {
  success: boolean;
  message?: string;
  result?: CastingDetailsResult;
}

export const getCastingDetailsApi = async (
  id: string | number,
): Promise<CastingDetailsResponse> => {
  const { data } = await AxiosInstance.get<CastingDetailsResponse>(
    `${ApiConstants.getCastingDetails}${id}`,
  );
  return data;
};

/**
 * Casting Action — apply / save / unsave / invite / reject a casting or role.
 *
 * Payload shape mirrors Angular's real, working `actionCasting()` method
 * in `apply-casting.component.ts` exactly (externalId, castingAction,
 * castingModule, castingProjectDetailId, userId), posted to the same
 * `saveCastingAction` endpoint constant.
 */
export interface SaveCastingActionRequest {
  externalId?: number;
  castingAction: CastingAction;
  castingModule: CastingModule;
  castingProjectDetailId: number;
  userId: number;
}

export interface SaveCastingActionResponse {
  success: boolean;
  message?: string;
}

export const saveCastingActionApi = async (
  body: SaveCastingActionRequest,
): Promise<SaveCastingActionResponse> => {
  const { data } = await AxiosInstance.post<SaveCastingActionResponse>(
    ApiConstants.saveCastingAction,
    body,
  );
  return data;
};

/* ------------------------------------------------------------------ */
/*  Post a Casting — project / role / audition, and applicants        */
/*  Ports Angular's CastingService.saveProjectDetail / saveRoleDetails /
 *  saveAuditionDetails / getCastingApplicants, called from
 *  castings-new/post-casting and castings-new/view-applicants.       */
/* ------------------------------------------------------------------ */

export interface CastingProjectDetailPayload {
  castingProjectDetailId?: number | string;
  projectTitle: string;
  productionType: string;
  genresType: string;
  productionCompanyName?: string;
  productionCompanyWebsite?: string;
  productionCompanyContact?: string;
  projectDescription?: string;
  anyContractDetails?: string;
  unionMembershipStatus: string;
  compensationBudgetDetailsType: string;
  compensationBudgetDetailsBase?: string;
  compensationBudgetDetailsAmount?: string;
  attachFileUrl?: string[];
  castingProjectStatus?: string; // CastingOwnerAction: DRAFT | POST
  listingExpirationDate: string;
  listingExpirationType: string;
  listingPostDate: string;
  userId?: string | number;
  collaborators?: string[];
  compensationDetails?: string;
  expectedHours?: string;
  otherBenefits?: string;
  currencySymbol?: string;
  minAmount?: string;
  amount?: string;
  nonMonetaryBenefits?: string[];
}

export interface CastingProjectDetailResponse {
  castingProjectDetailId: number;
  [key: string]: unknown;
}

export const saveProjectDetailApi = async (
  payload: CastingProjectDetailPayload,
): Promise<CastingProjectDetailResponse> => {
  const { data } = await AxiosInstance.post<CastingProjectDetailResponse>(
    ApiConstants.saveProjectDetail,
    payload,
  );
  return data;
};

export interface CastingRoleDtoResponse {
  castingRoleId?: number | string;
  roleTitle: string;
  roleTitleType: string;
  roleDescription?: string;
  roleSkillsGenres: string[];
  gender?: string;
  ethnicity?: string;
  ageRangeFrom?: number | string;
  ageRangeTo?: number | string;
  languages: { language: string; proficiency: string }[];
  accessDialect?: string;
  nudity?: string;
  remoteOpportunity?: string;
}

export interface SaveRoleDetailsPayload {
  castingProjectDetailId: number | string;
  seekingTalentFrom?: string;
  seekingTalentLocation?: string;
  seekingTalentCountry?: string[];
  castingRoleDtos: CastingRoleDto[];
  castingRolesRequirementId?: number | string;
  username?: string;
}

export interface SaveRoleDetailsResponse {
  castingRolesRequirementId: number;
  castingRoleDtos: CastingRoleDto[];
  [key: string]: unknown;
}

export const saveRoleDetailsApi = async (
  payload: SaveRoleDetailsPayload,
): Promise<SaveRoleDetailsResponse> => {
  const { data } = await AxiosInstance.post<SaveRoleDetailsResponse>(
    ApiConstants.saveRoleDetails,
    payload,
  );
  return data;
};

export interface CastingAuditionPayload {
  auditionType: string;
  castingAuditionId?: number | string;
  castingProjectDetailId: number | string;
  city?: string;
  country?: string;
  onlineMeetingLink?: string;
  roleTitleIds: (number | string)[];
  specialInstruction?: string;
  startDate?: string;
  startTime?: string;
  endDate?: string;
  endTime?: string;
  state?: string;
  location?: string;
  username?: string;
  venueName?: string;
  zipCode?: string;
}

export interface CastingAuditionResponse {
  castingAuditionId: number;
  [key: string]: unknown;
}

export const saveAuditionDetailsApi = async (
  payload: CastingAuditionPayload,
): Promise<CastingAuditionResponse> => {
  const { data } = await AxiosInstance.post<CastingAuditionResponse>(
    ApiConstants.saveAuditionDetails,
    payload,
  );
  return data;
};

export interface GetCastingApplicantsRequest {
  userId: number;
  externalId: number | string;
  castingIds: (number | string)[];
}

export interface CastingApplicant {
  id: number;
  profileData: {
    ProfileImage?: { origSrc?: string };
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export const getCastingApplicantsApi = async (
  body: GetCastingApplicantsRequest,
): Promise<CastingApplicant[]> => {
  const { data } = await AxiosInstance.post<CastingApplicant[]>(
    ApiConstants.getCastingApplicants,
    body,
  );
  return data;
};

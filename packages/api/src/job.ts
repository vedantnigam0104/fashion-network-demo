import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';

/* ------------------------------------------------------------------ */
/*  Jobs — post, search/browse, view detail, apply/save/view stats,    */
/*  view applicants, activate/deactivate/delete (job owner actions).   */
/*  Ports Angular's jobs/services/job-services.ts. This whole domain    */
/*  had zero React footprint before this file — confirmed missing in   */
/*  the original audit.                                                */
/* ------------------------------------------------------------------ */

// Matches Angular's JobModuleEnum exactly.
export type JobFilter =
  | 'RECOMMENDED'
  | 'SAVED_JOBS'
  | 'APPLIED_JOBS'
  | 'POSTED_JOBS'
  | 'DRAFT';

// Matches Angular's JobModuleStatTypeEnum exactly.
export type JobStatType = 'APPLY' | 'SAVE' | 'VIEW';

export interface JobPayload {
  jobId?: string | number;
  associateName: string[];
  associateType?: string;
  companyName: string;
  title: string;
  description: string;
  userId?: string | number;
  employmentType: string;
  remoteJob?: boolean;
  professionalRoles?: string[];
  skillsRequired: string[];
  locations: string[];
  jobSource?: string;
  applicationLink?: string;
  jobStatusType?: 'POST' | 'DRAFT';
  jobCreatedByUserId?: number;
}

export interface SaveJobResponse {
  success: boolean;
  message?: string;
  result?: { jobId: number; [key: string]: unknown };
}

export const saveJobApi = async (
  payload: JobPayload,
): Promise<SaveJobResponse> => {
  const { data } = await AxiosInstance.post<SaveJobResponse>(
    ApiConstants.saveJob,
    payload,
  );
  return data;
};

export interface JobSearchRequest {
  jobFilter: JobFilter;
  userId?: string | number;
  keyword?: string;
  employmentType?: string;
  locations?: string[];
  skillsRequired?: string[];
  remoteJob?: boolean;
}

export interface JobListItem {
  jobId: number;
  title: string;
  companyName: string;
  description?: string;
  employmentType?: string;
  locations?: string[];
  remoteJob?: boolean;
  profileUrl?: string;
  createdAt?: string;
  jobStatusType?: string;
  [key: string]: unknown;
}

export interface JobSearchResponse {
  totalCount: number;
  totalPages: number;
  jobsList: JobListItem[];
}

export const searchJobsApi = async (
  body: JobSearchRequest,
  pageNo = 1,
  pageSize = 10,
): Promise<JobSearchResponse> => {
  const { data } = await AxiosInstance.post<JobSearchResponse>(
    `${ApiConstants.searchJob}?pageSize=${pageSize}&pageNo=${pageNo}`,
    body,
  );
  return data;
};

export interface JobDetailResponse {
  jobDto?: JobListItem;
  [key: string]: unknown;
}

export const getJobDetailsApi = async (
  jobId: string | number,
  userId: string | number,
): Promise<JobDetailResponse> => {
  const { data } = await AxiosInstance.get<JobDetailResponse>(
    `${ApiConstants.getJobDetailsApiData}${jobId}/${userId}`,
  );
  return data;
};

export interface JobApplicant {
  userId: string;
  profileData?: {
    ProfileImage?: { origSrc?: string };
    name?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export interface JobAppliedResponse {
  jobDto?: JobListItem;
  userDtoList: JobApplicant[];
  [key: string]: unknown;
}

export const getJobAppliedApi = async (
  jobId: string | number,
  userId: string | number,
): Promise<JobAppliedResponse> => {
  const { data } = await AxiosInstance.get<JobAppliedResponse>(
    `${ApiConstants.getJobAppliedApiData}${jobId}/${userId}`,
  );
  return data;
};

export const deleteJobApi = async (jobId: string | number): Promise<any> => {
  const { data } = await AxiosInstance.delete(
    `${ApiConstants.deleteJob}${jobId}`,
  );
  return data;
};

export const activateJobApi = async (jobId: string | number): Promise<any> => {
  const { data } = await AxiosInstance.get(
    `${ApiConstants.activateJob}${jobId}`,
  );
  return data;
};

export const deactivateJobApi = async (
  jobId: string | number,
): Promise<any> => {
  const { data } = await AxiosInstance.get(
    `${ApiConstants.deActivateJob}${jobId}`,
  );
  return data;
};

export interface JobStatPayload {
  jobId: string | number;
  userId: string | number;
  jobStatType: JobStatType;
  applied?: boolean;
  save?: boolean;
}

// Angular's "save a stat" = APPLY or VIEW (jobStateSave endpoint).
export const jobStateSaveApi = async (
  payload: JobStatPayload,
): Promise<any> => {
  const { data } = await AxiosInstance.post(
    ApiConstants.jobStateSave,
    payload,
  );
  return data;
};

// Angular's "remove a stat" = SAVE toggle-off / un-favorite
// (jobStateDelete endpoint) — same payload shape.
export const jobStateDeleteApi = async (
  payload: JobStatPayload,
): Promise<any> => {
  const { data } = await AxiosInstance.post(
    ApiConstants.jobStateDelete,
    payload,
  );
  return data;
};

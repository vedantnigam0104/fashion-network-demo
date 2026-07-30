import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  saveJobApi,
  searchJobsApi,
  getJobDetailsApi,
  getJobAppliedApi,
  deleteJobApi,
  activateJobApi,
  deactivateJobApi,
  jobStateSaveApi,
  jobStateDeleteApi,
  type JobPayload,
  type SaveJobResponse,
  type JobSearchRequest,
  type JobSearchResponse,
  type JobDetailResponse,
  type JobAppliedResponse,
  type JobStatPayload,
} from '@shared/api/src/job';
import { ErrorResponse } from '@shared/api/src/axiosInstance';

export const useSaveJob = () => {
  const queryClient = useQueryClient();
  return useMutation<SaveJobResponse, ErrorResponse, JobPayload>({
    mutationKey: ['saveJob'],
    mutationFn: (payload) => saveJobApi(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['searchJobs'] });
    },
  });
};

export const useSearchJobs = (
  body: JobSearchRequest,
  pageNo = 1,
  pageSize = 10,
) =>
  useQuery<JobSearchResponse, ErrorResponse>({
    queryKey: ['searchJobs', body, pageNo, pageSize],
    queryFn: () => searchJobsApi(body, pageNo, pageSize),
    enabled: !!body.jobFilter,
  });

export const useJobDetails = (
  jobId?: string | number,
  userId?: string | number,
) =>
  useQuery<JobDetailResponse, ErrorResponse>({
    queryKey: ['jobDetails', jobId, userId],
    queryFn: () =>
      getJobDetailsApi(jobId as string | number, userId as string | number),
    enabled: !!jobId && !!userId,
  });

export const useJobApplicants = (
  jobId?: string | number,
  userId?: string | number,
) =>
  useQuery<JobAppliedResponse, ErrorResponse>({
    queryKey: ['jobApplicants', jobId, userId],
    queryFn: () =>
      getJobAppliedApi(jobId as string | number, userId as string | number),
    enabled: !!jobId && !!userId,
  });

export const useDeleteJob = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: (jobId) => deleteJobApi(jobId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['searchJobs'] }),
  });
};

export const useActivateJob = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: (jobId) => activateJobApi(jobId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['searchJobs'] }),
  });
};

export const useDeactivateJob = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, string | number>({
    mutationFn: (jobId) => deactivateJobApi(jobId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['searchJobs'] }),
  });
};

export const useJobStateSave = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, JobStatPayload>({
    mutationFn: (payload) => jobStateSaveApi(payload),
    onSuccess: (_d, payload) => {
      queryClient.invalidateQueries({
        queryKey: ['jobDetails', payload.jobId],
      });
      queryClient.invalidateQueries({ queryKey: ['searchJobs'] });
    },
  });
};

export const useJobStateDelete = () => {
  const queryClient = useQueryClient();
  return useMutation<any, ErrorResponse, JobStatPayload>({
    mutationFn: (payload) => jobStateDeleteApi(payload),
    onSuccess: (_d, payload) => {
      queryClient.invalidateQueries({
        queryKey: ['jobDetails', payload.jobId],
      });
      queryClient.invalidateQueries({ queryKey: ['searchJobs'] });
    },
  });
};

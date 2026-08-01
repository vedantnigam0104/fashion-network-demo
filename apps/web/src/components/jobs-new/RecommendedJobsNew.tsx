'use client';

import { useEffect, useState } from 'react';
import { jobsNewService, type JobListing } from '@/src/services/jobsNewService';
import JobCard from './JobCard';

export default function RecommendedJobsNew() {
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    jobsNewService.getAllJobs().then((data) => {
      setJobs(data.filter((j) => j.status === 'published' && !j.jobCreator));
      setLoading(false);
    });
    setSavedIds(jobsNewService.getSavedIds());
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Recommended Jobs</h1>
      <p className="mb-6 text-base text-neutral-500">Jobs matched to your profile and skills.</p>
      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-neutral-100" />)}</div>
      ) : jobs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 py-16 text-center text-sm text-neutral-500">No Jobs Found</div>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} saved={savedIds.includes(job.id)} onToggleSave={() => setSavedIds(jobsNewService.toggleSave(job.id))} />
          ))}
        </div>
      )}
    </div>
  );
}

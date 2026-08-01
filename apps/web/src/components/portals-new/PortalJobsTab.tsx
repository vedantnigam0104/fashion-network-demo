'use client';

import { useEffect, useState } from 'react';
import { jobsNewService, type JobListing } from '@/src/services/jobsNewService';
import JobCard from '../jobs-new/JobCard';

export default function PortalJobsTab() {
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    jobsNewService.getAllJobs().then((data) => {
      setJobs(data.filter((j) => j.status === 'published'));
      setLoading(false);
    });
    setSavedIds(jobsNewService.getSavedIds());
  }, []);

  return (
    <div className="grid grid-cols-1 gap-6 py-6 md:grid-cols-[280px_1fr]">
      <div className="rounded-2xl border border-neutral-200 bg-white p-4">
        <h4 className="mb-3 text-sm font-semibold text-neutral-900">Recruiting Stats</h4>
        <ul className="space-y-2 text-sm text-neutral-700">
          <li>Open Roles: {jobs.length}</li>
          <li>Total Applicants: {jobs.length * 3}</li>
        </ul>
      </div>

      <div>
        {loading ? (
          <div className="space-y-3">{[...Array(2)].map((_, i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-neutral-100" />)}</div>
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
    </div>
  );
}

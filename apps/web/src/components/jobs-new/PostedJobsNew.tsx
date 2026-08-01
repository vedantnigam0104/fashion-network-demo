'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { jobsNewService, type JobListing } from '@/src/services/jobsNewService';
import JobCard from './JobCard';

export default function PostedJobsNew() {
  const [posted, setPosted] = useState<JobListing[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    setPosted(jobsNewService.getPostedJobs());
    setSavedIds(jobsNewService.getSavedIds());
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Posted Jobs</h1>
      <p className="mb-6 text-base text-neutral-500">Jobs you&apos;ve posted.</p>
      {posted.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 py-16 text-center text-sm text-neutral-500">No Jobs Found</div>
      ) : (
        <div className="space-y-3">
          {posted.map((job) => (
            <div key={job.id} className="flex items-center gap-3">
              <div className="flex-1"><JobCard job={job} saved={savedIds.includes(job.id)} onToggleSave={() => setSavedIds(jobsNewService.toggleSave(job.id))} /></div>
              <div className="flex shrink-0 flex-col gap-1.5">
                <Link href={`/jobs/edit-a-job/${job.id}`} className="rounded-full border border-neutral-300 px-3 py-1.5 text-center text-xs font-medium hover:border-neutral-900">Edit</Link>
                <Link href={`/jobs/view-applicants/${job.id}`} className="rounded-full border border-neutral-300 px-3 py-1.5 text-center text-xs font-medium hover:border-neutral-900">Applicants</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

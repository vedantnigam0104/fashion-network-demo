'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MapPin } from 'lucide-react';
import { jobsNewService, type JobListing, type JobApplicant } from '@/src/services/jobsNewService';

export default function JobApplicantsNew() {
  const params = useParams<{ jobId: string }>();
  const router = useRouter();
  const [job, setJob] = useState<JobListing | null>(null);
  const [applicants, setApplicants] = useState<JobApplicant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params?.jobId) return;
    jobsNewService.getJobById(params.jobId).then((j) => {
      setJob(j);
      setLoading(false);
    });
    setApplicants(jobsNewService.getApplicants());
  }, [params?.jobId]);

  if (loading) return <div className="mx-auto max-w-3xl animate-pulse px-4 py-10"><div className="h-64 rounded-2xl bg-neutral-100" /></div>;
  if (!job) return <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-neutral-500">Job not found.</div>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <button type="button" onClick={() => router.back()} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="mb-6 border-b border-neutral-200 pb-5">
        <h1 className="text-2xl font-semibold text-neutral-900">{job.title}</h1>
        <p className="text-sm text-neutral-500">{job.profileName}</p>
      </div>

      <h2 className="mb-4 text-lg font-semibold text-neutral-900">{applicants.length} Applicants</h2>

      <div className="space-y-3">
        {applicants.map((user) => (
          <div key={user.id} className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 p-4">
            <Link href={`/creator/${user.id}`} className="flex min-w-0 flex-1 items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                <Image src={user.profilePicture} alt={user.displayName} fill className="object-cover" />
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold text-neutral-900 hover:underline">{user.displayName}</h3>
                <p className="flex items-center gap-1 truncate text-xs text-neutral-500"><MapPin size={11} /> {user.location}</p>
                <p className="truncate text-xs text-neutral-500">{user.professionalTitle}</p>
              </div>
            </Link>
            <Link href={`/creator/${user.id}`} className="shrink-0 rounded-full bg-neutral-900 px-4 py-2 text-xs font-medium text-white hover:bg-neutral-800">
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { ArrowLeft, Heart, MapPin, Clock } from 'lucide-react';
import { jobsNewService, type JobListing } from '@/src/services/jobsNewService';
import JobCard from './JobCard';

export default function JobDetailsNew() {
  const params = useParams<{ jobId: string }>();
  const router = useRouter();
  const [job, setJob] = useState<JobListing | null>(null);
  const [similarJobs, setSimilarJobs] = useState<JobListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    if (!params?.jobId) return;
    jobsNewService.getJobById(params.jobId).then((j) => {
      setJob(j);
      setLoading(false);
    });
    jobsNewService.getAllJobs().then((all) => setSimilarJobs(all.filter((j) => j.id !== params.jobId).slice(0, 3)));
    setApplied(jobsNewService.getAppliedIds().includes(params.jobId));
    const ids = jobsNewService.getSavedIds();
    setSavedIds(ids);
    setSaved(ids.includes(params.jobId));
  }, [params?.jobId]);

  const handleApply = () => {
    if (!job) return;
    jobsNewService.applyToJob(job.id);
    setApplied(true);
    toast('Application submitted successfully.');
  };

  const handleToggleSave = () => {
    if (!job) return;
    const next = jobsNewService.toggleSave(job.id);
    setSavedIds(next);
    setSaved(next.includes(job.id));
  };

  if (loading) return <div className="mx-auto max-w-3xl animate-pulse px-4 py-10"><div className="h-64 rounded-2xl bg-neutral-100" /></div>;
  if (!job) return <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-neutral-500">Job not found.</div>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <button type="button" onClick={() => router.back()} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
              <Image src={job.companyLogo} alt={job.profileName} fill className="object-cover" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-neutral-900 md:text-2xl">{job.title}</h1>
              <p className="text-sm text-neutral-500">{job.profileName}</p>
              <div className="mt-2 flex flex-wrap gap-3 text-xs text-neutral-400">
                <span className="flex items-center gap-1"><MapPin size={12} /> {job.remote ? 'Remote' : job.location}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {job.posted}</span>
              </div>
            </div>
          </div>
          {!job.jobCreator && (
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" onClick={handleApply} disabled={applied}
                className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] disabled:opacity-60">
                {applied ? 'Applied' : 'Apply Job'}
              </button>
              <button type="button" onClick={handleToggleSave} aria-label="Save job" className="rounded-full border border-neutral-300 p-2.5 text-neutral-500 hover:border-neutral-900">
                <Heart size={17} className={saved ? 'fill-red-500 text-red-500' : ''} />
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 border-t border-neutral-100 pt-5">
          <h2 className="mb-2 text-sm font-semibold text-neutral-900">Job Description</h2>
          <p className="text-sm leading-relaxed text-neutral-700">{job.description}</p>
        </div>

        <div className="mt-5">
          <h2 className="mb-2 text-sm font-semibold text-neutral-900">Skills Required</h2>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((s) => <span key={s} className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700">{s}</span>)}
          </div>
        </div>

        <div className="mt-5">
          <h2 className="mb-2 text-sm font-semibold text-neutral-900">Professional Roles</h2>
          <div className="flex flex-wrap gap-2">
            {job.professionalRoles.map((r) => <span key={r} className="rounded-full bg-[#D4AF37]/10 px-3 py-1 text-xs text-[#a8862a]">{r}</span>)}
          </div>
        </div>

        <div className="mt-6 border-t border-neutral-100 pt-5 text-lg font-semibold text-neutral-900">{job.salary}</div>
      </div>

      {similarJobs.length > 0 && (
        <div className="mt-8">
          <h3 className="mb-4 text-lg font-semibold text-neutral-900">Similar Jobs — {similarJobs.length}</h3>
          <div className="space-y-3">
            {similarJobs.map((j) => (
              <JobCard key={j.id} job={j} saved={savedIds.includes(j.id)} onToggleSave={() => setSavedIds(jobsNewService.toggleSave(j.id))} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

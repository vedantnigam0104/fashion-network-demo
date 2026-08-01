'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock, Bookmark } from 'lucide-react';
import type { JobListing } from '@/src/services/jobsNewService';

export default function JobCard({
  job,
  saved,
  onToggleSave,
}: {
  job: JobListing;
  saved: boolean;
  onToggleSave: () => void;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-4 transition-shadow hover:shadow-md">
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
        <Image src={job.companyLogo} alt={job.profileName} fill className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <Link href={`/jobs/detail/${job.id}`} className="block truncate text-base font-semibold text-neutral-900 hover:underline">
          {job.title}
        </Link>
        <p className="truncate text-sm text-neutral-500">{job.profileName}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-neutral-400">
          <span className="flex items-center gap-1"><MapPin size={12} /> {job.remote ? 'Remote' : job.location}</span>
          <span className="flex items-center gap-1"><Clock size={12} /> {job.posted}</span>
          <span>{job.employmentType}</span>
        </div>
        {job.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {job.tags.map((t) => <span key={t} className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] text-neutral-700">{t}</span>)}
          </div>
        )}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <button type="button" onClick={onToggleSave} aria-label="Save job" className="text-neutral-300 hover:text-[#D4AF37]">
          <Bookmark size={17} className={saved ? 'fill-[#D4AF37] text-[#D4AF37]' : ''} />
        </button>
        <span className="text-xs font-semibold text-neutral-900">{job.salary}</span>
      </div>
    </div>
  );
}

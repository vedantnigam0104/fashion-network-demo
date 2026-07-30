'use client';

/**
 * Jobs & Castings -- redesigned in a LinkedIn (professional, social
 * proof, applicant avatars) x Upwork (skill tags, budget/rate clarity,
 * saved/bookmarked jobs) hybrid style. Framer Motion for card entry,
 * hover lift, and the save-button pop animation.
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { toast } from 'sonner';
import { MapPin, Clock, DollarSign, Check, Bookmark, Briefcase, Users, TrendingUp } from 'lucide-react';
import { jobsMockService, type JobListing } from '@/src/services/demoModuleServices';

export default function DemoJobsBoard() {
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<JobListing | null>(null);
  const [filter, setFilter] = useState<'all' | 'remote' | 'saved'>('all');

  useEffect(() => {
    jobsMockService.getJobs().then((data) => {
      setJobs(data);
      setSelected(data[0] ?? null);
      setLoading(false);
    });
  }, []);

  const handleApply = (job: JobListing) => {
    setApplied((prev) => ({ ...prev, [job.id]: true }));
    toast(`Application sent for ${job.title}`);
  };

  const toggleSave = (id: string) => {
    setSaved((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleJobs = jobs.filter((j) => {
    if (filter === 'remote') return j.remote;
    if (filter === 'saved') return saved[j.id];
    return true;
  });

  // Deterministic "applicant count" + avatar pool per job, LinkedIn-style
  // social proof — same faces reused across the mock creator pool.
  const applicantPool = [
    '/images/about-us/about-us-2.jpg',
    '/images/about-us/our-vision-2.jpg',
    '/images/about-us/our-mission-2.jpg',
  ];

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl animate-pulse space-y-3 px-4 py-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-neutral-100" />
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Jobs & Castings</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Opportunities from brands, studios, and productions across the network.
          </p>
        </div>
        <div className="flex gap-2">
          {[
            { key: 'all' as const, label: 'All' },
            { key: 'remote' as const, label: 'Remote' },
            { key: 'saved' as const, label: 'Saved' },
          ].map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                filter === f.key
                  ? 'bg-neutral-900 text-white shadow-sm'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        {/* Job list */}
        <div className="space-y-3">
          {visibleJobs.length === 0 && (
            <p className="py-8 text-center text-sm text-neutral-500">No jobs match this filter.</p>
          )}
          <AnimatePresence>
            {visibleJobs.map((job, i) => {
              const applicants = 12 + (i * 7) % 40;
              return (
                <motion.button
                  key={job.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -2 }}
                  type="button"
                  onClick={() => setSelected(job)}
                  className={`flex w-full items-start gap-3 rounded-2xl border bg-white p-4 text-left transition-all ${
                    selected?.id === job.id
                      ? 'border-[#D4AF37] shadow-md'
                      : 'border-neutral-200 hover:border-neutral-300 hover:shadow-sm'
                  }`}>
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                    <Image src={job.companyLogo} alt={job.company} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-neutral-900">{job.title}</div>
                        <div className="truncate text-xs text-neutral-500">{job.company}</div>
                      </div>
                      <motion.span
                        whileTap={{ scale: 0.8 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSave(job.id);
                        }}
                        className="shrink-0 cursor-pointer text-neutral-300 transition-colors hover:text-[#D4AF37]">
                        <Bookmark size={16} className={saved[job.id] ? 'fill-[#D4AF37] text-[#D4AF37]' : ''} />
                      </motion.span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-neutral-400">
                      <span className="flex items-center gap-0.5">
                        <MapPin className="h-3 w-3" /> {job.remote ? 'Remote' : job.location}
                      </span>
                      <span className="flex items-center gap-0.5">
                        <Clock className="h-3 w-3" /> {job.posted}
                      </span>
                    </div>
                    {/* LinkedIn-style stacked applicant avatars */}
                    <div className="mt-2 flex items-center gap-1.5">
                      <div className="flex -space-x-2">
                        {applicantPool.map((a, idx) => (
                          <div key={idx} className="relative h-5 w-5 overflow-hidden rounded-full ring-2 ring-white">
                            <Image src={a} alt="" fill className="object-cover" />
                          </div>
                        ))}
                      </div>
                      <span className="text-[11px] text-neutral-400">{applicants} applicants</span>
                    </div>
                  </div>
                  {applied[job.id] && (
                    <span className="shrink-0 rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-medium text-green-700">
                      Applied
                    </span>
                  )}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Job detail */}
        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="h-fit rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                  <Image src={selected.companyLogo} alt={selected.company} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold text-neutral-900">{selected.title}</h2>
                  <div className="text-sm text-neutral-500">{selected.company}</div>
                </div>
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  type="button"
                  onClick={() => toggleSave(selected.id)}
                  className={`shrink-0 rounded-full border p-2 transition-colors ${
                    saved[selected.id] ? 'border-[#D4AF37] text-[#a8862a]' : 'border-neutral-200 text-neutral-400 hover:border-neutral-400'
                  }`}>
                  <Bookmark size={16} className={saved[selected.id] ? 'fill-[#D4AF37]' : ''} />
                </motion.button>
              </div>

              {/* Upwork-style rate/budget strip */}
              <div className="mt-4 grid grid-cols-3 divide-x divide-neutral-100 rounded-xl bg-neutral-50 py-3 text-center">
                <div>
                  <div className="flex items-center justify-center gap-1 text-xs text-neutral-400"><DollarSign size={12} /> Rate</div>
                  <div className="mt-0.5 text-sm font-semibold text-neutral-900">{selected.salary}</div>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-xs text-neutral-400"><Briefcase size={12} /> Type</div>
                  <div className="mt-0.5 text-sm font-semibold text-neutral-900">{selected.type}</div>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-xs text-neutral-400"><TrendingUp size={12} /> Posted</div>
                  <div className="mt-0.5 text-sm font-semibold text-neutral-900">{selected.posted}</div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-neutral-700">{selected.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {selected.tags.map((t) => (
                  <span key={t} className="rounded-full bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#a8862a]">
                    #{t}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-1.5 text-xs text-neutral-400">
                <Users size={13} /> {12 + (jobs.indexOf(selected) * 7) % 40} people have applied
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => handleApply(selected)}
                disabled={applied[selected.id]}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] py-3 text-sm font-semibold text-neutral-900 transition-colors hover:bg-[#c4a030] disabled:opacity-60">
                {applied[selected.id] ? (
                  <>
                    <Check className="h-4 w-4" /> Application Sent
                  </>
                ) : (
                  'Apply Now'
                )}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

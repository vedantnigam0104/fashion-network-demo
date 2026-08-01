'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { jobsNewService, type JobListing } from '@/src/services/jobsNewService';
import JobCard from './JobCard';

type MainTab = 'best-matches' | 'applied' | 'saved' | 'posted';
type PostedSubTab = 'published' | 'drafts';

export default function JobsDashboardNew() {
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [drafts, setDrafts] = useState<JobListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBusiness, setIsBusiness] = useState(false);
  const [tab, setTab] = useState<MainTab>('best-matches');
  const [postedSubTab, setPostedSubTab] = useState<PostedSubTab>('published');
  const [appliedIds, setAppliedIds] = useState<string[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    setIsBusiness(typeof window !== 'undefined' && !!localStorage.getItem('isBusinessView'));
    jobsNewService.getAllJobs().then((data) => {
      setJobs(data);
      setLoading(false);
    });
    setDrafts(jobsNewService.getDrafts());
    setAppliedIds(jobsNewService.getAppliedIds());
    setSavedIds(jobsNewService.getSavedIds());
  }, []);

  const toggleSave = (id: string) => setSavedIds(jobsNewService.toggleSave(id));

  const bestMatches = jobs.filter((j) => j.status === 'published' && !j.jobCreator);
  const appliedJobs = jobs.filter((j) => appliedIds.includes(j.id));
  const savedJobs = jobs.filter((j) => savedIds.includes(j.id));
  const postedPublished = jobs.filter((j) => j.jobCreator && j.status === 'published');

  const visibleList = useMemo(() => {
    if (tab === 'applied') return appliedJobs;
    if (tab === 'saved') return savedJobs;
    if (tab === 'posted') return postedSubTab === 'published' ? postedPublished : drafts;
    return bestMatches;
  }, [tab, postedSubTab, appliedJobs, savedJobs, postedPublished, drafts, bestMatches]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Jobs</h1>
        <Link href="/jobs/post-a-job" className="flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030]">
          <Plus size={16} /> Post a Job
        </Link>
      </div>

      <div className="mb-6 flex gap-1 border-b border-neutral-200">
        <TabBtn active={tab === 'best-matches'} onClick={() => setTab('best-matches')}>Best Matches</TabBtn>
        {!isBusiness && <TabBtn active={tab === 'applied'} onClick={() => setTab('applied')}>Applied ({appliedJobs.length})</TabBtn>}
        <TabBtn active={tab === 'saved'} onClick={() => setTab('saved')}>Saved ({savedJobs.length})</TabBtn>
        {isBusiness && <TabBtn active={tab === 'posted'} onClick={() => setTab('posted')}>Posted</TabBtn>}
      </div>

      {tab === 'posted' && isBusiness && (
        <div className="mb-4 flex gap-2">
          {(['published', 'drafts'] as const).map((s) => (
            <button key={s} type="button" onClick={() => setPostedSubTab(s)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium capitalize ${postedSubTab === s ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-600'}`}>
              {s} {s === 'published' ? `(${postedPublished.length})` : `(${drafts.length})`}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-neutral-100" />)}
        </div>
      ) : visibleList.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 py-16 text-center text-sm text-neutral-500">No Jobs Found</div>
      ) : (
        <div className="space-y-3">
          {visibleList.map((job, i) => (
            <motion.div key={job.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              {tab === 'posted' ? (
                <div className="flex items-center gap-3">
                  <div className="flex-1"><JobCard job={job} saved={savedIds.includes(job.id)} onToggleSave={() => toggleSave(job.id)} /></div>
                  <div className="flex shrink-0 flex-col gap-1.5">
                    <Link href={`/jobs/edit-a-job/${job.id}`} className="rounded-full border border-neutral-300 px-3 py-1.5 text-center text-xs font-medium hover:border-neutral-900">Edit</Link>
                    <Link href={`/jobs/view-applicants/${job.id}`} className="rounded-full border border-neutral-300 px-3 py-1.5 text-center text-xs font-medium hover:border-neutral-900">Applicants</Link>
                  </div>
                </div>
              ) : (
                <JobCard job={job} saved={savedIds.includes(job.id)} onToggleSave={() => toggleSave(job.id)} />
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

function TabBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick}
      className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${active ? 'border-[#D4AF37] text-neutral-900' : 'border-transparent text-neutral-500 hover:text-neutral-900'}`}>
      {children}
    </button>
  );
}

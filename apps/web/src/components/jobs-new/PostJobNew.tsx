'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Plus, X } from 'lucide-react';
import { jobsNewService, type JobListing } from '@/src/services/jobsNewService';

const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Casting', 'Internship'];
const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

export default function PostJobNew({ jobId }: { jobId?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(Boolean(jobId));
  const [publishing, setPublishing] = useState(false);

  const [associateName, setAssociateName] = useState('My Business Portal');
  const [companyName, setCompanyName] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [employmentType, setEmploymentType] = useState(EMPLOYMENT_TYPES[0]);
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [location, setLocation] = useState('');
  const [remoteJob, setRemoteJob] = useState(false);
  const [roles, setRoles] = useState<string[]>([]);
  const [roleInput, setRoleInput] = useState('');
  const [salary, setSalary] = useState('');

  useEffect(() => {
    if (!jobId) return;
    jobsNewService.getJobById(jobId).then((job) => {
      if (job) {
        setCompanyName(job.company);
        setTitle(job.title);
        setDescription(job.description);
        setEmploymentType(job.employmentType);
        setSkills(job.skills);
        setLocation(job.location);
        setRemoteJob(job.remote);
        setRoles(job.professionalRoles);
        setSalary(job.salary);
      }
      setLoading(false);
    });
  }, [jobId]);

  const addSkill = () => {
    const v = skillInput.trim();
    if (v && !skills.includes(v)) setSkills((prev) => [...prev, v]);
    setSkillInput('');
  };
  const addRole = () => {
    const v = roleInput.trim();
    if (v && !roles.includes(v)) setRoles((prev) => [...prev, v]);
    setRoleInput('');
  };

  const buildJob = (): JobListing => ({
    id: jobId ?? `local-job-${Date.now()}`,
    title,
    company: companyName,
    profileName: companyName,
    companyLogo: '/images/business/portal-thumbnail.jpg',
    location: remoteJob ? 'Remote' : location,
    type: employmentType,
    employmentType,
    remote: remoteJob,
    salary: salary || 'Not specified',
    posted: 'Just now',
    tags: roles,
    skills,
    professionalRoles: roles,
    description,
    jobCreator: true,
    status: 'published',
  });

  const validate = () => {
    if (!companyName.trim() || !title.trim() || !description.trim() || !location.trim()) {
      toast('Please fill in the required fields.');
      return false;
    }
    return true;
  };

  const handleSaveDraft = () => {
    if (!title.trim()) {
      toast('Give the job a title first.');
      return;
    }
    jobsNewService.saveDraft({ ...buildJob(), status: 'draft' });
    toast('Saved as draft');
    router.push('/jobs');
  };

  const handlePublish = async () => {
    if (!validate()) return;
    setPublishing(true);
    await new Promise((r) => setTimeout(r, 600));
    jobsNewService.publishJob(buildJob());
    setPublishing(false);
    toast(jobId ? 'Job updated successfully' : 'Job posted successfully');
    router.push('/jobs');
  };

  if (loading) return <div className="mx-auto max-w-2xl animate-pulse px-4 py-10"><div className="h-64 rounded-2xl bg-neutral-100" /></div>;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">{jobId ? 'Edit Job' : 'Post a Job'}</h1>

      <div className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-6">
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Associate Job with *</label>
          <select value={associateName} onChange={(e) => setAssociateName(e.target.value)} className={inputClass}>
            <option>My Business Portal</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Company Name *</label>
          <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Job Title *</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={150} className={inputClass} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Job Description *</label>
          <textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} className={inputClass} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Employment Type *</label>
          <select value={employmentType} onChange={(e) => setEmploymentType(e.target.value)} className={inputClass}>
            {EMPLOYMENT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Skills Required *</label>
          <div className="flex gap-2">
            <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())} className={inputClass} />
            <button type="button" onClick={addSkill} className="rounded-full border border-neutral-300 px-4 text-sm"><Plus size={14} /></button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs">{s}
                <button type="button" onClick={() => setSkills((prev) => prev.filter((x) => x !== s))}><X size={12} /></button>
              </span>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 flex items-center gap-2 text-sm font-medium text-neutral-700">
            Job Location(s) *
            <span className="ml-2 flex items-center gap-1.5 text-xs font-normal text-neutral-500">
              <input type="checkbox" checked={remoteJob} onChange={(e) => setRemoteJob(e.target.checked)} /> Remote
            </span>
          </label>
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location Name" disabled={remoteJob} className={inputClass} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Professional Role(s)</label>
          <div className="flex gap-2">
            <input value={roleInput} onChange={(e) => setRoleInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addRole())} className={inputClass} />
            <button type="button" onClick={addRole} className="rounded-full border border-neutral-300 px-4 text-sm"><Plus size={14} /></button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {roles.map((r) => (
              <span key={r} className="flex items-center gap-1 rounded-full bg-[#D4AF37]/10 px-3 py-1 text-xs text-[#a8862a]">{r}
                <button type="button" onClick={() => setRoles((prev) => prev.filter((x) => x !== r))}><X size={12} /></button>
              </span>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">Salary / Rate</label>
          <input value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="e.g. $60k - $80k" className={inputClass} />
        </div>

        <div className="flex flex-wrap justify-end gap-3 border-t border-neutral-100 pt-4">
          <button type="button" onClick={() => router.back()} className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium">Cancel</button>
          <button type="button" onClick={handleSaveDraft} className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium">Save as Draft</button>
          <button type="button" onClick={handlePublish} disabled={publishing}
            className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] disabled:opacity-60">
            {publishing ? 'Publishing…' : jobId ? 'Update Job' : 'Post Job'}
          </button>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock, Filter, X } from 'lucide-react';
import { castingNewService, type Casting } from '@/src/services/castingNewService';

type ArtistTab = 'best-match' | 'applied' | 'saved';
type BusinessTab = 'posted' | 'draft';

const PRODUCTION_TYPES = ['Runway Show', 'Editorial', 'Fitting', 'Content Production', 'Commercial'];
const COMPENSATION_TYPES = ['Paid', 'Unpaid', 'Trade'];
const UNION_STATUSES = ['Union', 'Non-Union'];
const SKILLS = ['Runway Walk', 'Posing', 'Editorial Photography', 'Video Editing'];

/**
 * Rebuilt from scratch to match Angular's castings-new / CastingListComponent
 * exactly: tabs differ by account type (Best Matches/Applied/Saved for
 * individual accounts, Posted/Draft for business accounts), a full filter
 * sidebar (Gender, Age range, Location + Remote, Production Type, 
 * Compensation Type, Skills, Union Membership Status), sort dropdown, and
 * the same card layout (image, chips, title, date, location, View Casting).
 * Runs entirely on local mock data -- no backend calls.
 */
export default function CastingListNew() {
  const [castings, setCastings] = useState<Casting[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBusiness, setIsBusiness] = useState(false);
  const [artistTab, setArtistTab] = useState<ArtistTab>('best-match');
  const [businessTab, setBusinessTab] = useState<BusinessTab>('posted');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'latest' | 'oldest'>('latest');

  const [gender, setGender] = useState('Any');
  const [ageMin, setAgeMin] = useState(18);
  const [ageMax, setAgeMax] = useState(60);
  const [location, setLocation] = useState('');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [productionTypes, setProductionTypes] = useState<string[]>([]);
  const [compensationTypes, setCompensationTypes] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [unionStatuses, setUnionStatuses] = useState<string[]>([]);

  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [appliedRoleIds, setAppliedRoleIds] = useState<string[]>([]);

  useEffect(() => {
    setIsBusiness(typeof window !== 'undefined' && !!localStorage.getItem('isBusinessView'));
    castingNewService.getCastings().then((data) => {
      setCastings(data);
      setLoading(false);
    });
    setSavedIds(castingNewService.getSavedIds());
    setAppliedRoleIds(castingNewService.getAppliedRoleIds());
  }, []);

  const toggle = (list: string[], setList: (v: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const filtered = useMemo(() => {
    let result = castings;
    if (isBusiness) {
      result = result.filter((c: any) => (businessTab === 'draft' ? c.isDraft : !c.isDraft));
    } else {
      if (artistTab === 'saved') result = result.filter((c) => savedIds.includes(c.id));
      if (artistTab === 'applied') result = result.filter((c) => c.roles.some((r) => appliedRoleIds.includes(r.id)));
    }
    if (location.trim()) {
      result = result.filter((c) => c.location.toLowerCase().includes(location.trim().toLowerCase()));
    }
    if (remoteOnly) result = result.filter((c) => c.remoteOpportunity);
    if (productionTypes.length) result = result.filter((c) => productionTypes.includes(c.productionType));
    if (compensationTypes.length) result = result.filter((c) => compensationTypes.includes(c.compensationBudgetDetailsType));
    if (unionStatuses.length) result = result.filter((c) => c.unionMembershipStatus.some((u) => unionStatuses.includes(u)));
    if (skills.length) result = result.filter((c) => c.roles.some((r) => r.roleSkillsGenres.some((s) => skills.includes(s))));
    if (gender !== 'Any') result = result.filter((c) => c.roles.some((r) => r.gender === gender || r.gender === 'Any'));
    result = result.filter((c) => c.roles.some((r) => r.ageRangeTo >= ageMin && r.ageRangeFrom <= ageMax));

    const sorted = [...result].sort((a, b) => {
      const da = new Date(a.listingPostDateStr).getTime();
      const db = new Date(b.listingPostDateStr).getTime();
      return sortBy === 'latest' ? db - da : da - db;
    });
    return sorted;
  }, [castings, isBusiness, artistTab, businessTab, savedIds, appliedRoleIds, location, remoteOnly, productionTypes, compensationTypes, unionStatuses, skills, gender, ageMin, ageMax, sortBy]);

  const resetFilters = () => {
    setGender('Any');
    setAgeMin(18);
    setAgeMax(60);
    setLocation('');
    setRemoteOnly(false);
    setProductionTypes([]);
    setCompensationTypes([]);
    setSkills([]);
    setUnionStatuses([]);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Tabs -- differ by account type, matching Angular exactly */}
      <div className="mb-6 flex gap-1 border-b border-neutral-200">
        {isBusiness ? (
          <>
            <TabBtn active={businessTab === 'posted'} onClick={() => setBusinessTab('posted')}>
              Posted ({castings.filter((c: any) => !c.isDraft).length})
            </TabBtn>
            <TabBtn active={businessTab === 'draft'} onClick={() => setBusinessTab('draft')}>
              Draft ({castings.filter((c: any) => c.isDraft).length})
            </TabBtn>
          </>
        ) : (
          <>
            <TabBtn active={artistTab === 'best-match'} onClick={() => setArtistTab('best-match')}>Best Matches</TabBtn>
            <TabBtn active={artistTab === 'applied'} onClick={() => setArtistTab('applied')}>Applied ({appliedRoleIds.length})</TabBtn>
            <TabBtn active={artistTab === 'saved'} onClick={() => setArtistTab('saved')}>Saved ({savedIds.length})</TabBtn>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        {/* Filters sidebar */}
        <aside className={`${showFilters ? 'fixed inset-0 z-50 overflow-y-auto bg-white p-4' : 'hidden'} lg:relative lg:z-auto lg:block lg:h-fit lg:rounded-2xl lg:border lg:border-neutral-200 lg:p-5`}>
          <Link href="/castings/post-casting" className="mb-5 block rounded-full bg-[#D4AF37] py-2.5 text-center text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030]">
            Post a Casting
          </Link>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-neutral-900">Filters</h3>
            <div className="flex items-center gap-2">
              <button type="button" onClick={resetFilters} className="text-xs font-medium text-neutral-500 hover:text-neutral-900">Reset</button>
              <button type="button" onClick={() => setShowFilters(false)} className="lg:hidden"><X size={18} /></button>
            </div>
          </div>

          <div className="space-y-5 text-sm">
            <div>
              <label className="mb-1.5 block font-medium text-neutral-700">Gender</label>
              <div className="flex flex-wrap gap-2">
                {['Any', 'Female', 'Male'].map((g) => (
                  <button key={g} type="button" onClick={() => setGender(g)}
                    className={`rounded-full border px-3 py-1 text-xs ${gender === g ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-300 text-neutral-600'}`}>
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-medium text-neutral-700">Age Range</label>
              <div className="flex items-center gap-2">
                <input type="number" value={ageMin} onChange={(e) => setAgeMin(Number(e.target.value))} className="w-16 rounded-lg border border-neutral-300 px-2 py-1 text-xs" />
                <span className="text-neutral-400">to</span>
                <input type="number" value={ageMax} onChange={(e) => setAgeMax(Number(e.target.value))} className="w-16 rounded-lg border border-neutral-300 px-2 py-1 text-xs" />
              </div>
            </div>

            <div>
              <label className="mb-1.5 flex items-center justify-between font-medium text-neutral-700">
                <span>Location</span>
                <span className="flex items-center gap-1 text-xs font-normal text-neutral-500">
                  <input type="checkbox" checked={remoteOnly} onChange={(e) => setRemoteOnly(e.target.checked)} /> Remote Only
                </span>
              </label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City or country" className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs" />
            </div>

            <FilterChecklist label="Production Type" options={PRODUCTION_TYPES} selected={productionTypes} onToggle={(v) => toggle(productionTypes, setProductionTypes, v)} />
            <FilterChecklist label="Compensation Type" options={COMPENSATION_TYPES} selected={compensationTypes} onToggle={(v) => toggle(compensationTypes, setCompensationTypes, v)} />
            <FilterChecklist label="Skill(s)" options={SKILLS} selected={skills} onToggle={(v) => toggle(skills, setSkills, v)} />
            <FilterChecklist label="Union Membership Status" options={UNION_STATUSES} selected={unionStatuses} onToggle={(v) => toggle(unionStatuses, setUnionStatuses, v)} />
          </div>
        </aside>

        {/* Casting list */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm text-neutral-500">
              Showing <span className="font-medium text-neutral-900">{filtered.length}</span> Castings
            </div>
            <div className="flex items-center gap-3">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'latest' | 'oldest')} className="rounded-full border border-neutral-300 px-3 py-1.5 text-xs">
                <option value="latest">Latest Date First</option>
                <option value="oldest">Older Date First</option>
              </select>
              <button type="button" onClick={() => setShowFilters(true)} className="flex items-center gap-1 rounded-full border border-neutral-300 px-3 py-1.5 text-xs lg:hidden">
                <Filter size={13} /> Filters
              </button>
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => <div key={i} className="h-40 animate-pulse rounded-2xl bg-neutral-100" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-neutral-300 py-16 text-center text-sm text-neutral-500">
              No Castings Found
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((casting, i) => (
                <motion.div key={casting.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
                  <div className="flex flex-col gap-4 p-4 sm:flex-row">
                    <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:w-56">
                      <Image src={casting.images[0]} alt={casting.projectTitle} fill className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700">{casting.productionType}</span>
                        <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700">{casting.compensationBudgetDetailsType}</span>
                        {casting.unionMembershipStatus.map((u) => (
                          <span key={u} className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700">{u}</span>
                        ))}
                      </div>
                      <Link href={`/castings/casting-details/${casting.id}`} className="mt-2 block text-lg font-semibold text-neutral-900 hover:underline">
                        {casting.projectTitle}
                      </Link>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-neutral-500">
                        <span className="flex items-center gap-1">
                          <Clock size={12} /> {new Date(casting.listingPostDateStr).toLocaleDateString(undefined, { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' })}
                          {casting.isExpired && <span className="ml-1 text-red-500">(Expired)</span>}
                        </span>
                        <span className="flex items-center gap-1"><MapPin size={12} /> {casting.location}</span>
                      </div>
                      <Link href={`/castings/casting-details/${casting.id}`} className="mt-3 inline-block rounded-full border border-neutral-300 px-4 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-900">
                        View Casting
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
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

function FilterChecklist({ label, options, selected, onToggle }: { label: string; options: string[]; selected: string[]; onToggle: (v: string) => void }) {
  return (
    <div>
      <label className="mb-1.5 block font-medium text-neutral-700">{label}</label>
      <div className="space-y-1.5">
        {options.map((opt) => (
          <label key={opt} className="flex cursor-pointer items-center gap-2 text-xs text-neutral-600">
            <input type="checkbox" checked={selected.includes(opt)} onChange={() => onToggle(opt)} />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { Pencil, Mail, Phone, Globe, Plus } from 'lucide-react';
import { businessPortalService, type BusinessPortal } from '@/src/services/businessPortalService';
import PortalJobsTab from './PortalJobsTab';
import EditPortalInfoModal from './EditPortalInfoModal';
import EditContactDetailsModal from './EditContactDetailsModal';

type Tab = 'overview' | 'jobs';

/**
 * Matches Angular's real ViewPortalComponent structure exactly: the
 * "Portfolio" tab link is commented out (dead) in Angular's own
 * portal-tabs.component.html -- only Overview and Jobs are real, live
 * tabs, so that's all that's built here. "Service Categories" and
 * "Team Members" sidebar widgets are also confirmed commented out in
 * Angular's source and were not rebuilt.
 */
export default function ViewPortalNew() {
  const router = useRouter();
  const [portal, setPortal] = useState<BusinessPortal | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>('overview');
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const updatePortal = async (updated: BusinessPortal) => {
    await businessPortalService.savePortal(updated);
    setPortal(updated);
  };

  useEffect(() => {
    businessPortalService.getPortals().then((all) => {
      setPortal(all.find((p) => p.status === 'PUBLISH') ?? all[0] ?? null);
      setLoading(false);
    });
  }, []);

  if (loading || !portal) {
    return <div className="mx-auto max-w-5xl animate-pulse px-4 py-8"><div className="h-72 rounded-2xl bg-neutral-100" /></div>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <div className="relative h-48 overflow-hidden rounded-b-2xl bg-neutral-200 md:h-64">
        <Image src={portal.cover} alt={portal.companyName} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      <div className="relative -mt-14 flex flex-col gap-4 px-2 md:-mt-16 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-4 border-white bg-neutral-100 md:h-28 md:w-28">
            <Image src={portal.logo} alt={portal.companyName} fill className="object-cover" />
          </div>
          <div className="pb-2">
            <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">{portal.companyName}</h1>
            <p className="text-sm text-neutral-500">@{portal.companyUrl}</p>
          </div>
        </div>
        {portal.businessOwner && (
          <button
            type="button"
            onClick={() => router.push('/business/edit')}
            className="flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-900">
            <Pencil size={15} /> Edit Portal
          </button>
        )}
      </div>

      {/* Tabs -- matches Angular exactly: Overview + Jobs only (Portfolio confirmed dead) */}
      <div className="mt-6 flex gap-1 border-b border-neutral-200">
        {[
          { key: 'overview' as const, label: 'Overview' },
          { key: 'jobs' as const, label: 'Jobs' },
        ].map((t) => (
          <button key={t.key} type="button" onClick={() => setTab(t.key)}
            className={`border-b-2 px-4 py-3 text-sm font-medium transition-colors ${tab === t.key ? 'border-[#D4AF37] text-neutral-900' : 'border-transparent text-neutral-500 hover:text-neutral-900'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-1 gap-6 py-6 md:grid-cols-[280px_1fr]">
          <div className="space-y-4">
            {portal.businessOwner && (
              <Link href="/jobs/post-a-job" className="block rounded-full bg-[#D4AF37] py-2.5 text-center text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030]">
                Post Job
              </Link>
            )}

            <Widget title="Portal Info" onEdit={portal.businessOwner ? () => setInfoModalOpen(true) : undefined}>
              <p className="mb-1 text-sm font-semibold text-neutral-900">{portal.companyTagline}</p>
              <p className="text-sm text-neutral-600">{portal.companyDesc}</p>
            </Widget>

            <Widget title="Portal Details">
              <ul className="space-y-1.5 text-sm text-neutral-700">
                <li>Founded: {portal.yearFounded}</li>
                <li>Type: {portal.portalType}</li>
                <li>Country: {portal.country}</li>
                <li>Company Size: {portal.companySize}</li>
              </ul>
            </Widget>

            {portal.industries.length > 0 && (
              <Widget title="Industry">
                <div className="flex flex-wrap gap-1.5">
                  {portal.industries.map((i) => <span key={i} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-700">{i}</span>)}
                </div>
                {portal.skills.length > 0 && (
                  <>
                    <p className="mb-1.5 mt-4 text-xs font-semibold text-neutral-500">Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {portal.skills.map((s) => <span key={s} className="rounded-full bg-[#D4AF37]/10 px-2.5 py-1 text-xs text-[#a8862a]">{s}</span>)}
                    </div>
                  </>
                )}
              </Widget>
            )}

            <Widget title="Contact" onEdit={portal.businessOwner ? () => setContactModalOpen(true) : undefined}>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2 text-neutral-700"><Mail size={14} className="text-neutral-400" /> <a href={`mailto:${portal.email}`} className="hover:underline">{portal.email}</a></li>
                {portal.phoneNumber && <li className="flex items-center gap-2 text-neutral-700"><Phone size={14} className="text-neutral-400" /> <a href={`tel:${portal.phoneNumber}`} className="hover:underline">{portal.phoneNumber}</a></li>}
                {portal.website && <li className="flex items-center gap-2 text-neutral-700"><Globe size={14} className="text-neutral-400" /> <a href={`https://${portal.website}`} target="_blank" rel="noreferrer" className="hover:underline">{portal.website}</a></li>}
              </ul>
            </Widget>
          </div>

          <div />
        </div>
      )}

      {tab === 'jobs' && <PortalJobsTab />}

      {infoModalOpen && (
        <EditPortalInfoModal
          companyTagline={portal.companyTagline}
          companyDesc={portal.companyDesc}
          onClose={() => setInfoModalOpen(false)}
          onSave={(tagline, desc) => {
            updatePortal({ ...portal, companyTagline: tagline, companyDesc: desc });
            setInfoModalOpen(false);
            toast('Portal Info updated');
          }}
        />
      )}

      {contactModalOpen && (
        <EditContactDetailsModal
          email={portal.email}
          phoneNumber={portal.phoneNumber}
          website={portal.website}
          onClose={() => setContactModalOpen(false)}
          onSave={(email, phoneNumber, website) => {
            updatePortal({ ...portal, email, phoneNumber, website });
            setContactModalOpen(false);
            toast('Contact Details updated');
          }}
        />
      )}
    </div>
  );
}

function Widget({ title, onEdit, children }: { title: string; onEdit?: () => void; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-neutral-900">{title}</h4>
        {onEdit && <button type="button" onClick={onEdit} aria-label={`Edit ${title}`} className="text-neutral-400 hover:text-neutral-900"><Pencil size={13} /></button>}
      </div>
      {children}
    </div>
  );
}

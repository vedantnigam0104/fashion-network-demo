'use client';

import { useBusinessInfo, useSaveBusinessInfo } from '@shared/query';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@shared/ui';
import CustomCard from '@shared/ui/CustomCard/CustomCard';
import IconButton from '@shared/ui/IconButton/IconButton';
import { Ellipsis, Eye } from 'lucide-react';
import { useState } from 'react';
import EditContactDetailsModal from '../business-profile/EditContactDetailsModal';
import EditPortalInfoModal from '../business-profile/EditPortalInfoDialog';
import TopContactCard from './TopContactCard';

// Define the business info type inline for now
interface BusinessInfoResponse {
  businessInfoId: number;
  businessDetailsId: number;
  businessContactDetailsId: number;
  fromUserId: number;
  userId: number;
  companyName: string;
  portalType: string;
  city: string;
  state: string;
  businessField: {
    business: string[];
  };
  locations?: any;
  languages?: any;
  specialisedSkills: {
    skills: string[];
  };
  companyTagline?: string | null;
  companyUrl?: string | null;
  companyLogoUrl?: string | null;
  status: string;
  username?: string | null;
  companyDesc?: string | null;
  locationTimezone?: string | null;
  email?: string | null;
  website?: string | null;
  businessAddress: string;
  phoneNumber: string;
  industries: string[];
  companyType?: string | null;
  country: string;
  zipCode: string;
  companySize: string;
  yearFounded: string;
  iso2: string;
  dialCode?: string | null;
  businessOwner: boolean;
  subscribed: boolean;
  subscribedCount: string;
  profileStage: number;
  associatedAs: string[];
}

interface Job {
  id: string;
  title: string;
  portalName: string;
  location: string;
  employmentType: string;
  isRemote?: boolean;
  postedAgo: string;
  applicants: number;
  coverUrl?: string;
}

interface Props {
  userName: string | number;
}

interface WithTagline {
  tagline?: string;
}

export default function BusinessProfileShell({ userName: userName }: Props) {
  const [tab, setTab] = useState<'overview' | 'jobs'>('overview');

  // Use the useBusinessInfo hook to fetch business data
  const { data: businessData, isLoading, error } = useBusinessInfo(userName);
  const saveBusinessInfoMutation = useSaveBusinessInfo();

  // Debug logging
  console.log('BusinessProfileShell Debug:', {
    userName,
    businessData,
    isLoading,
    error,
    hasBusinessData: !!businessData,
    dataKeys: businessData ? Object.keys(businessData) : [],
    result: businessData?.result,
    resultKeys: businessData?.result ? Object.keys(businessData.result) : [],
  });

  if (isLoading) {
    return (
      <div className="p-6 text-neutral-500 dark:text-neutral-400">
        Loading profile…
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-red-500 dark:text-red-400">
        Error loading business profile: {error.message}
      </div>
    );
  }

  if (!businessData) {
    return (
      <div className="p-6 text-neutral-500 dark:text-neutral-400">
        No business data available
      </div>
    );
  }

  // Extract the actual business data from the API response
  // Handle both wrapped (GetBusinessInfoResponse) and unwrapped (BusinessInfoResponse) structures
  const businessInfo: BusinessInfoResponse =
    businessData.result || (businessData as unknown as BusinessInfoResponse);

  // Additional safety check
  if (!businessInfo || typeof businessInfo !== 'object') {
    return (
      <div className="p-6 text-red-500 dark:text-red-400">
        Invalid business data structure
      </div>
    );
  }

  // Safely destructure with fallbacks
  const {
    companyName = '',
    country = '',
    city = '',
    state = '',
    companyTagline = '',
    companyDesc = '',
  } = businessInfo;

  // demo: wire to API later
  const jobs: Job[] = [
    {
      id: '1',
      title: 'fdsfds',
      portalName: companyName || '—',
      location: 'london',
      employmentType: 'Full-Time',
      isRemote: true,
      postedAgo: '1 Month ago',
      applicants: 0,
      coverUrl: '',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl p-4 lg:grid lg:grid-cols-12 lg:gap-6">
      <div className="order-1 lg:order-2 lg:col-span-8">
        <CustomCard>
          <div className="flex h-52 items-center justify-center">
            <div className="text-2xl font-semibold text-neutral-400 dark:text-neutral-600">
              Trendsapio
            </div>
          </div>
        </CustomCard>
      </div>

      <div className="order-2 mt-4 lg:order-1 lg:col-span-4 lg:mt-0">
        <TopContactCard
          displayName={companyName}
          userName={businessInfo.userId.toString()}
          locationLabel={city && state ? `${city}, ${state}` : ''}
          countryLabel={country || ''}
          offsetMin={undefined}
          title={businessInfo.associatedAs || []}
          profileViews={0}
          projectViews={0}
          projectLikes={0}
          subscribers={0}
          connections={0}
          isBusinessProfile={true}
          portalId={businessInfo.userId.toString()}
        />
      </div>

      <div className="order-3 lg:col-span-12">
        <div className="relative flex items-center justify-between border-b border-neutral-200 px-1 pt-3 dark:border-neutral-800 sm:px-4">
          <div className="w-9" />
          <nav
            aria-label="Profile tabs"
            className="absolute left-1/2 -translate-x-1/2">
            <ul className="flex items-center gap-10 sm:gap-16">
              <li>
                <button
                  type="button"
                  onClick={() => setTab('overview')}
                  className={`relative -mb-px px-1 text-[16px] leading-[36px] transition-colors ${
                    tab === 'overview'
                      ? 'font-semibold text-neutral-900 after:absolute after:-bottom-[1px] after:left-1/2 after:h-[2px] after:w-28 after:-translate-x-1/2 after:bg-neutral-900 after:content-[""] dark:text-neutral-100 dark:after:bg-neutral-100 sm:after:w-36'
                      : 'font-medium text-neutral-600 hover:text-neutral-800 dark:text-neutral-300 dark:hover:text-neutral-100'
                  }`}>
                  Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setTab('jobs')}
                  className={`relative -mb-px px-1 text-[16px] leading-[36px] transition-colors ${
                    tab === 'jobs'
                      ? 'font-semibold text-neutral-900 after:absolute after:-bottom-[1px] after:left-1/2 after:h-[2px] after:w-28 after:-translate-x-1/2 after:bg-neutral-900 after:content-[""] dark:text-neutral-100 dark:after:bg-neutral-100 sm:after:w-36'
                      : 'font-medium text-neutral-600 hover:text-neutral-800 dark:text-neutral-300 dark:hover:text-neutral-100'
                  }`}>
                  Jobs
                </button>
              </li>
            </ul>
          </nav>

          <div className="h-9 w-9 rounded-full border border-neutral-200 bg-neutral-100 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
            <IconButton ariaLabel="Preview">
              <Eye className="mx-auto h-5 w-5" />
            </IconButton>
          </div>
        </div>
      </div>

      {tab === 'overview' && (
        <>
          <div className="order-4 mt-3 lg:order-5 lg:col-span-8 lg:mt-4">
            <div className="h-10 w-full rounded-md border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900" />
          </div>

          <div className="order-5 mt-3 lg:order-4 lg:col-span-4 lg:mt-4">
            <CustomCard>
              <div className="rounded-t-lg bg-[#E5E6EB] p-4 dark:bg-[#3F4042]">
                <button
                  type="button"
                  onClick={() =>
                    toast(
                      "Posting jobs isn't available yet — the Jobs module hasn't been migrated.",
                    )
                  }
                  className="h-11 w-full rounded-full text-base font-semibold text-white shadow-sm transition-[filter] hover:brightness-95 focus:outline-none"
                  style={{
                    background:
                      'linear-gradient(90deg, #D32F2F 0%, #C62828 40%, #B71C1C 100%)',
                  }}>
                  Post Job
                </button>
              </div>

              <section className="px-4 pb-4 pt-6 sm:px-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[18px] font-semibold text-neutral-900 dark:text-neutral-100">
                    Portal Info
                  </h3>
                  <div className="h-8 w-8 rounded-full bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                    <EditPortalInfoModal
                      initialTagline={companyTagline || ''}
                      initialDescription={companyDesc || ''}
                      onSave={async ({ tagline, description }) => {
                        try {
                          await saveBusinessInfoMutation.mutateAsync({
                            ...(businessInfo as unknown as Record<
                              string,
                              unknown
                            >),
                            companyTagline: tagline,
                            companyDesc: description,
                            status: businessInfo.status as
                              | 'PUBLISH'
                              | 'DRAFT',
                          } as any);
                          toast('Portal info updated');
                        } catch {
                          toast(
                            'Something went wrong saving portal info. Please try again.',
                          );
                        }
                      }}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-[16px] font-semibold text-neutral-900 dark:text-neutral-100">
                    {companyTagline || '—'}
                  </div>
                  {companyDesc && (
                    <p className="text-sm text-neutral-700 dark:text-neutral-300">
                      {companyDesc}
                    </p>
                  )}
                </div>
              </section>
              <Divider />

              {/* Portal Details */}
              <section className="px-4 py-5 sm:px-6">
                <h3 className="mb-4 text-[16px] font-semibold text-neutral-900 dark:text-neutral-100">
                  Portal Details
                </h3>
                <div className="space-y-3 text-[14px]">
                  <Row
                    label="Founded"
                    value={businessInfo.yearFounded || '—'}
                  />
                  <Row label="Type" value={businessInfo.portalType || '—'} />
                  <Row label="Country" value={businessInfo.country || '—'} />
                  <Row
                    label="Company Size"
                    value={businessInfo.companySize || '—'}
                  />
                </div>
              </section>
              <Divider />

              <section className="px-4 py-5 sm:px-6">
                <h3 className="mb-1 text-[16px] font-semibold text-neutral-900 dark:text-neutral-100">
                  Industry
                </h3>
                <div className="text-sm text-neutral-700 dark:text-neutral-300">
                  {businessInfo.industries && businessInfo.industries.length > 0
                    ? businessInfo.industries.join(', ')
                    : '—'}
                </div>
              </section>
              <Divider />

              <section className="px-4 py-5 sm:px-6">
                <h3 className="mb-1 text-[16px] font-semibold text-neutral-900 dark:text-neutral-100">
                  Skills
                </h3>
                <div className="text-sm text-neutral-700 dark:text-neutral-300">
                  {businessInfo.specialisedSkills?.skills &&
                  businessInfo.specialisedSkills.skills.length > 0
                    ? businessInfo.specialisedSkills.skills.join(', ')
                    : '—'}
                </div>
              </section>
              <Divider />

              <section className="px-4 pb-6 pt-5 sm:px-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[16px] font-semibold text-neutral-900 dark:text-neutral-100">
                    Contact
                  </h3>
                  <div className="h-8 w-8 rounded-full bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                    <EditContactDetailsModal
                      initialEmail={businessInfo.email || ''}
                      initialPhone={businessInfo.phoneNumber || ''}
                      initialWebsite={
                        businessInfo.website || businessInfo.companyUrl || ''
                      }
                      onSave={async ({ email, phone, website }) => {
                        try {
                          await saveBusinessInfoMutation.mutateAsync({
                            ...(businessInfo as unknown as Record<
                              string,
                              unknown
                            >),
                            email,
                            phoneNumber: phone,
                            companyUrl: website,
                            status: businessInfo.status as
                              | 'PUBLISH'
                              | 'DRAFT',
                          } as any);
                          toast('Contact details updated');
                        } catch {
                          toast(
                            'Something went wrong saving contact details. Please try again.',
                          );
                        }
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-3 text-[14px]">
                  <IconRow
                    icon="i-ph:envelope-simple-duotone"
                    text={businessInfo.email || '—'}
                  />
                  <IconRow
                    icon="i-ph:phone-duotone"
                    text={
                      businessInfo.phoneNumber
                        ? `${businessInfo.dialCode} ${businessInfo.phoneNumber}`
                        : '—'
                    }
                  />
                  <IconRow
                    icon="i-ph:globe-duotone"
                    text={
                      businessInfo.website || businessInfo.companyUrl || '—'
                    }
                  />
                </div>
              </section>
            </CustomCard>
          </div>
        </>
      )}

      {tab === 'jobs' && (
        <div className="order-4 lg:col-span-12">
          {/* stack on mobile/tablet, side-by-side on desktop */}
          <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[340px,1fr]">
            {/* Stats card */}
            <RecruitingStatsCard
              postings={jobs.length}
              applicants={jobs.reduce((n, j) => n + (j.applicants ?? 0), 0)}
            />
            {/* Job tiles */}
            <div className="space-y-10">
              {jobs.map((job) => (
                <JobTile key={job.id} job={job} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* =============== helpers =============== */

function Divider() {
  return (
    <div className="mx-4 h-px bg-neutral-200 dark:bg-neutral-800 sm:mx-6" />
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  return (
    <div>
      <span className="text-neutral-600 dark:text-neutral-400">{label} :</span>{' '}
      <span className="text-neutral-900 dark:text-neutral-100">
        {value ?? ''}
      </span>
    </div>
  );
}

function IconRow({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`${icon} text-[18px]`} />
      <span className="truncate text-neutral-900 dark:text-neutral-100">
        {text}
      </span>
    </div>
  );
}

function RecruitingStatsCard({
  postings,
  applicants,
}: {
  postings: number;
  applicants: number;
}) {
  return (
    <CustomCard>
      <div className="px-6 pb-6 pt-5">
        <div className="mb-4 text-center text-[22px] font-semibold text-neutral-900 dark:text-neutral-100">
          Recruiting Stats
        </div>

        <div className="mb-5 grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-3xl font-semibold text-neutral-900 dark:text-neutral-100">
              {postings}
            </div>
            <div className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Job Posting
            </div>
          </div>
          <div>
            <div className="text-3xl font-semibold text-neutral-900 dark:text-neutral-100">
              {applicants}
            </div>
            <div className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Applicants
            </div>
          </div>
        </div>

        <button
          type="button"
          className="h-11 w-full rounded-full text-base font-semibold text-white shadow-sm transition-[filter] hover:brightness-95 focus:outline-none"
          style={{
            background:
              'linear-gradient(90deg, #D32F2F 0%, #C62828 40%, #B71C1C 100%)',
          }}>
          Post Job
        </button>
      </div>
    </CustomCard>
  );
}

function JobTile({ job }: { job: Job }) {
  return (
    <div className="max-w-[740px]">
      <div className="relative h-[300px] w-[300px] overflow-hidden rounded bg-neutral-200 dark:bg-neutral-800">
        {job.coverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={job.coverUrl}
            alt={job.title}
            width={300}
            height={300}
            className="h-[300px] w-[300px] object-cover"
          />
        ) : null}

        <div className="absolute left-3 top-3">
          <JobMenu
            onEdit={() => console.log('Edit job')}
            onDelete={() => console.log('Delete job')}
            onActivate={() => console.log('Activate job')}
          />
        </div>
      </div>

      {/* details */}
      <div className="mt-4">
        <div className="text-[28px] font-semibold leading-tight text-neutral-900 dark:text-neutral-100 sm:text-[32px]">
          {job.title}
        </div>
        <div className="mt-1 text-[22px] font-semibold leading-tight text-neutral-900 dark:text-neutral-100 sm:text-[26px]">
          {job.portalName}
        </div>

        <div className="mt-3 flex items-center gap-2 text-[14px] text-neutral-700 dark:text-neutral-300">
          <span className="i-ph:map-pin-duotone text-[16px]" />
          {job.location}
        </div>
        <div className="mt-2 flex items-center gap-2 text-[14px] text-neutral-700 dark:text-neutral-300">
          <span className="i-ph:briefcase-duotone text-[16px]" />
          {job.employmentType}
        </div>

        {job.isRemote ? (
          <div className="mt-2 text-[14px] text-neutral-700 dark:text-neutral-300">
            Remote
          </div>
        ) : null}

        <div className="mt-2 text-[14px] text-neutral-700 dark:text-neutral-300">
          Posted {job.postedAgo} · {job.applicants} applicants
        </div>
      </div>
    </div>
  );
}

function JobMenu({
  onEdit,
  onDelete,
  onActivate,
}: {
  onEdit?: () => void;
  onDelete?: () => void;
  onActivate?: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label="Job actions"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow hover:bg-white dark:bg-neutral-900/90 dark:text-neutral-200">
          <Ellipsis size={18} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="bottom"
        align="start"
        sideOffset={8}
        className="w-56 rounded-xl border border-neutral-200 bg-white p-1 shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
        <DropdownMenuItem
          onSelect={() => onEdit?.()}
          className="cursor-pointer rounded-lg px-4 py-3 text-[18px] leading-6 focus:bg-neutral-100 dark:focus:bg-neutral-800">
          Edit Job
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => onDelete?.()}
          className="cursor-pointer rounded-lg px-4 py-3 text-[18px] leading-6 focus:bg-neutral-100 dark:focus:bg-neutral-800">
          Delete Job
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => onActivate?.()}
          className="cursor-pointer rounded-lg px-4 py-3 text-[18px] leading-6 focus:bg-neutral-100 dark:focus:bg-neutral-800">
          Activate
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@shared/ui/Card';
import { Button } from '@shared/ui/Button';
import { Label } from '@shared/ui/Label';
import { MultiSelect } from '@shared/ui/MultiSelect';

/* -------------------------------------------------------------------------- */
/*                                Flow storage                                */
/* -------------------------------------------------------------------------- */

const STORAGE_KEY = 'tsp_business_profile_draft';

type Step1Draft = {
  companyName: string;
  username: string;
  companyUrl: string;
  companyLogoUrl?: string;
  phoneNumber?: string;
  iso2?: string;
  zipCode?: string;
  businessAddress: string;
  state?: string;
  city?: string;
  country: string;
};

type ServerIds = {
  businessInfoId?: number;
  businessDetailsId?: number;
  businessContactDetailsId?: number;
  userId?: number;
  fromUserId?: number | string;
};

type DraftRoot = {
  ids?: ServerIds;
  step1?: Step1Draft;
};

function loadDraft(): DraftRoot {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as DraftRoot) : {};
  } catch {
    return {};
  }
}

function clean<T extends Record<string, any>>(obj: T): T {
  const out: Record<string, any> = {};
  Object.keys(obj).forEach((k) => {
    const v = obj[k as keyof T];
    if (v !== undefined && v !== null && v !== '') out[k] = v;
  });
  return out as T;
}

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type BusinessDescriptionValue = {
  jobTitles: string[]; // max 1
  fields: string[]; // max 5
  industries: string[]; // max 3
};

type Option = { label: string; value: string };

type Props = {
  value?: Partial<BusinessDescriptionValue>;
  onChange?: (next: BusinessDescriptionValue) => void;

  onBack?: () => void; // optional: falls back to router back

  /** Optional: override options (else sensible defaults below) */
  jobTitleOptions?: Option[];
  fieldOptions?: Option[];
  industryOptions?: Option[];

  /** Layout/styling hooks */
  className?: string;
};

/* -------------------------------------------------------------------------- */
/*                              Default option sets                           */
/* -------------------------------------------------------------------------- */

const DEFAULT_JOB_TITLES: Option[] = [
  'CEO',
  'CMO',
  'CTO',
  'COO',
  'Founder',
  'Owner',
  'Partner',
  'Director',
  'Manager',
  'Lead',
  'Head',
  'Specialist',
  'Consultant',
].map((l) => ({ label: l, value: l.toLowerCase().replace(/\s+/g, '_') }));

const DEFAULT_FIELDS: Option[] = [
  'Production',
  'Marketing',
  'Sales',
  'Design',
  'Operations',
  'Finance',
  'HR',
  'Customer Support',
  'Product',
  'Engineering',
].map((l) => ({ label: l, value: l.toLowerCase().replace(/\s+/g, '_') }));

const DEFAULT_INDUSTRIES: Option[] = [
  'Art & Crafts',
  'Audio & Video',
  'Animation & Multimedia',
  'Beauty & Cosmetics',
  'Education',
  'Education & eLearning',
  'Events & Décor Services',
  'Food & Beverages',
  'Healthcare',
  'Hospitality',
  'IT & Software',
  'Manufacturing',
  'Media & Entertainment',
  'Real Estate',
  'Retail',
  'Travel & Tourism',
].map((l) => ({
  label: l,
  value: l
    .toLowerCase()
    .replace(/\s+&\s+/g, '_and_')
    .replace(/\s+/g, '_'),
}));

/* -------------------------------------------------------------------------- */
/*                                Small helpers                               */
/* -------------------------------------------------------------------------- */

function StepperBars() {
  return (
    <div className="mb-6 flex items-center justify-center gap-2">
      <span className="h-[3px] w-12 rounded-full bg-neutral-400/40 dark:bg-neutral-500" />
      <span className="h-[3px] w-12 rounded-full bg-neutral-600/70 dark:bg-neutral-300/70" />
    </div>
  );
}

function FieldGroup({
  label,
  required,
  children,
  helper,
  error,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  helper?: React.ReactNode;
  error?: string | null;
}) {
  return (
    <div className="space-y-1">
      <Label className="text-[15px] font-semibold">
        {label}{' '}
        {required && (
          <span className="font-bold text-neutral-900 dark:text-neutral-50">
            *
          </span>
        )}
      </Label>
      {children}
      {helper ? (
        <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
          {helper}
        </p>
      ) : null}
      {error ? (
        <p className="text-[13px] font-medium text-red-500">{error}</p>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Main                                     */
/* -------------------------------------------------------------------------- */

export default function BusinessDescriptionStep({
  value,
  onChange,
  onBack,
  jobTitleOptions = DEFAULT_JOB_TITLES,
  fieldOptions = DEFAULT_FIELDS,
  industryOptions = DEFAULT_INDUSTRIES,
  className,
}: Props) {
  const router = useRouter();
  const draft = loadDraft();

  // Redirect back if step 1 data is missing
  React.useEffect(() => {
    if (!draft.step1) router.replace('/business-portal-business-details');
  }, []);

  const [form, setForm] = React.useState<BusinessDescriptionValue>({
    jobTitles: value?.jobTitles ?? [],
    fields: value?.fields ?? [],
    industries: value?.industries ?? [],
  });

  const [touched, setTouched] = React.useState({
    job: false,
    fields: false,
    industries: false,
  });
  const [submitting, setSubmitting] = React.useState(false);

  const update = (patch: Partial<BusinessDescriptionValue>) => {
    setForm((prev) => {
      const next = { ...prev, ...patch };
      onChange?.(next);
      return next;
    });
  };

  const isValid = React.useMemo(
    () =>
      form.jobTitles.length >= 1 &&
      form.fields.length >= 1 &&
      form.industries.length >= 1,
    [form],
  );

  // Map value → label for payload
  const labelByValue = React.useMemo(() => {
    const map = new Map<string, string>();
    [...jobTitleOptions, ...fieldOptions, ...industryOptions].forEach((o) =>
      map.set(o.value, o.label),
    );
    return map;
  }, [jobTitleOptions, fieldOptions, industryOptions]);

  const toLabels = (vals: string[]) =>
    vals.map((v) => labelByValue.get(v) || v);

  /* ------------------------------- submit flow ------------------------------ */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ job: true, fields: true, industries: true });
    if (!isValid || !draft.step1) return;

    setSubmitting(true);
    try {
      const s1 = draft.step1;
      // Build STEP 2 payload (PUBLISH), matching your second cURL.
      const step2Payload = clean({
        ...(draft.ids || {}),
        companyName: s1.companyName,
        portalType: '',
        city: s1.city,
        state: s1.state,
        businessField: { business: toLabels(form.fields) },
        locations: null,
        languages: null,
        specialisedSkills: null,
        companyTagline: null,
        companyUrl: s1.companyUrl, // keep same slug
        companyLogoUrl: s1.companyLogoUrl || '',
        status: 'PUBLISH' as const,
        username: s1.username,
        companyDesc: null,
        locationTimezone: null,
        email: null,
        website: null,
        businessAddress: s1.businessAddress,
        phoneNumber: s1.phoneNumber || '',
        industries: toLabels(form.industries),
        companyType: null,
        country: s1.country,
        zipCode: s1.zipCode || '',
        companySize: null,
        yearFounded: null,
        iso2: s1.iso2,
        dialCode: null,
        businessOwner: false,
        subscribed: false,
        subscribedCount: null,
        profileStage: 2 as const,
        associatedAs: toLabels(form.jobTitles),
      });

      // ⏭ Ready to call: POST https://dts-api.trendsapio.com/api/business/complete/profile
      // await api.completeProfile(step2Payload, token)
      console.log('[STEP 2] /complete/profile payload', step2Payload);

      // Navigate to the new portal URL
      const usernameSlug = s1.username || 'portal';
      router.replace(`/p/${encodeURIComponent(usernameSlug)}`);
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------------------------------- UI ---------------------------------- */

  return (
    <Card
      className={cn(
        'mx-auto w-full border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-800/90',
        className,
      )}>
      <CardContent className="p-4 md:p-12">
        <StepperBars />

        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
          {/* Job Title (max 1) */}
          <FieldGroup
            label="Job Title"
            required
            error={
              touched.job && form.jobTitles.length === 0
                ? 'Job Title is required'
                : null
            }>
            <MultiSelect
              options={jobTitleOptions}
              value={form.jobTitles}
              onChange={(v) => update({ jobTitles: v })}
              placeholder="Select Associated As..."
              maxItems={1}
              className="rounded-lg bg-neutral-100/80 px-3 py-2 dark:bg-neutral-700/80"
              contentClassName="border-neutral-200 dark:border-neutral-700"
            />
          </FieldGroup>

          {/* Business Fields (max 5) */}
          <FieldGroup
            label="Business Fields"
            required
            helper="You can select upto 5 fields"
            error={
              touched.fields && form.fields.length === 0
                ? 'Business Fields are required'
                : null
            }>
            <MultiSelect
              options={fieldOptions}
              value={form.fields}
              onChange={(v) => update({ fields: v })}
              placeholder="Select Business Fields..."
              maxItems={5}
              className="rounded-lg bg-neutral-100/80 px-3 py-2 dark:bg-neutral-700/80"
              contentClassName="border-neutral-200 dark:border-neutral-700"
            />
          </FieldGroup>

          {/* Business Industry Categories (max 3) */}
          <FieldGroup
            label="Business Industry Catagories"
            required
            helper="You can select upto 3 categories"
            error={
              touched.industries && form.industries.length === 0
                ? 'At least one industry is required'
                : null
            }>
            <MultiSelect
              options={industryOptions}
              value={form.industries}
              onChange={(v) => update({ industries: v })}
              placeholder="Select industries..."
              maxItems={3}
              className="rounded-lg bg-neutral-100/80 px-3 py-2 dark:bg-neutral-700/80"
              contentClassName="border-neutral-200 dark:border-neutral-700"
              maxDropdownHeight={320}
            />
          </FieldGroup>

          {/* Footer */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="outline"
              size="lg"
              height="48px"
              onClick={onBack ?? (() => router.back())}
              className="rounded-full">
              Back
            </Button>

            <Button
              type="submit"
              size="lg"
              height="48px"
              disabled={submitting || !isValid}
              className={cn(
                'rounded-full px-6 font-semibold text-white',
                'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-600/90 hover:to-red-500/90',
                'shadow-[0_10px_18px_-6px_rgba(0,0,0,0.35)]',
              )}>
              Create Business Portal
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

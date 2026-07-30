'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@shared/ui/Card';
import { Button } from '@shared/ui/Button';
import { Input } from '@shared/ui/Input';
import { Label } from '@shared/ui/Label';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ImageUploader, PhoneField, CountrySelect } from '@shared/ui';
import { CityStateField } from '../common/CityStateField';
import { BusinessUsernameField } from '../common/BusinessUsernameField';

/* -------------------------------------------------------------------------- */
/*                                Flow storage                                */
/* -------------------------------------------------------------------------- */

const STORAGE_KEY = 'tsp_business_profile_draft';

type Step1Draft = {
  companyName: string; // portalName
  username: string; // chosen business username / slug
  companyUrl: string; // same as username unless you change it later
  companyLogoUrl?: string; // if you upload separately later
  phoneNumber?: string;
  iso2?: string; // country code (IN/US/…)
  zipCode?: string;
  businessAddress: string; // raw “City, State, Country”
  state?: string;
  city?: string;
  country: string; // Country name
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

function saveDraft(next: DraftRoot) {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

/* -------------------------------------------------------------------------- */
/*                               Component input                              */
/* -------------------------------------------------------------------------- */

const USERNAME_PREFIX = 'https://www.trendsapio.com/p/';

type FormState = {
  logo?: File | null;
  portalName: string;
  username: string;
  phoneCode: string;
  phoneNumber: string;
  country: string; // CODE e.g. "IN"
  cityState: string; // "City, State, Country"
  zipCode?: string;
};

const COUNTRY_OPTIONS = [
  { name: 'India', code: 'IN' },
  { name: 'United States', code: 'US' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'United Arab Emirates', code: 'AE' },
  { name: 'Thailand', code: 'TH' },
];

const codeFromName = (name: string) =>
  COUNTRY_OPTIONS.find((c) => c.name === name)?.code ?? '';

const nameFromCode = (code: string) =>
  COUNTRY_OPTIONS.find((c) => c.code === code)?.name ?? '';

/* --------------------------------- helpers -------------------------------- */

function splitAddress(s: string, fallbackCountryName: string) {
  const parts = s
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  let city = '';
  let state = '';
  let country = fallbackCountryName || '';
  if (parts.length === 1) {
    city = parts[0];
  } else if (parts.length === 2) {
    [city, state] = parts;
  } else if (parts.length >= 3) {
    city = parts[0];
    state = parts[1];
    country = parts[parts.length - 1] || fallbackCountryName || '';
  }
  return { city, state, country };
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
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function BusinessDetailsForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = React.useState(false);
  const [isUsernameFree, setIsUsernameFree] = React.useState(false);

  const [form, setForm] = React.useState<FormState>({
    portalName: '',
    username: '',
    phoneCode: '',
    phoneNumber: '',
    country: '',
    cityState: '',
    zipCode: '',
    logo: null,
  });

  const [touched, setTouched] = React.useState<Record<string, boolean>>({});
  const onBlur = (k: keyof FormState) =>
    setTouched((t) => ({ ...t, [k]: true }));

  const isInvalid = (k: keyof FormState) => {
    if (!touched[k]) return false;
    if (
      k === 'portalName' ||
      k === 'username' ||
      k === 'country' ||
      k === 'cityState'
    ) {
      return !form[k];
    }
    return false;
  };

  /* ------------------------------- submit flow ------------------------------ */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setTouched((t) => ({
      ...t,
      portalName: true,
      username: true,
      country: true,
      cityState: true,
    }));

    const requiredOk =
      form.portalName && form.username && form.country && form.cityState;
    if (!requiredOk) return;

    setSubmitting(true);
    try {
      const countryName = nameFromCode(form.country);
      const addressParts = splitAddress(form.cityState, countryName);

      // Build STEP 1 payload (DRAFT), matching your cURL signature.
      const step1Payload = clean({
        ...(loadDraft().ids || {}), // keep space for ids if you already have them
        companyName: form.portalName.trim(),
        companyUrl: form.username.trim(), // using username as companyUrl (adjust easily later)
        companyLogoUrl: '', // upload later → keep empty string like your cURL
        phoneNumber: form.phoneNumber || '',
        iso2: form.country || '',
        zipCode: form.zipCode || '',
        businessAddress: form.cityState.trim(),
        state: addressParts.state || undefined,
        city: addressParts.city || undefined,
        country: addressParts.country || countryName,
        status: 'DRAFT' as const,
        profileStage: 1 as const,
        // fromUserId resolved by backend token typically; include via ids if needed
      });

      // ⏭ Ready to call: POST https://dts-api.trendsapio.com/api/business/complete/profile
      // await api.completeProfile(step1Payload, token)
      // For now, just log:
      console.log('[STEP 1] /complete/profile payload', step1Payload);

      // Persist for step 2
      const nextDraft: DraftRoot = {
        ...loadDraft(),
        step1: {
          companyName: form.portalName.trim(),
          username: form.username.trim(),
          companyUrl: form.username.trim(),
          companyLogoUrl: '',
          phoneNumber: form.phoneNumber || '',
          iso2: form.country || '',
          zipCode: form.zipCode || '',
          businessAddress: form.cityState.trim(),
          state: addressParts.state,
          city: addressParts.city,
          country: addressParts.country || countryName,
        },
      };
      saveDraft(nextDraft);

      // Navigate to Step 2
      router.push('/business-portal-describe-business');
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------------------------------- UI ---------------------------------- */

  return (
    <Card
      className={cn(
        'mx-auto w-full border-neutral-200 bg-neutral-900/30 shadow-sm dark:border-neutral-800 dark:bg-neutral-800',
        'md:backdrop-blur-0',
      )}>
      <CardContent className="p-4 md:p-12">
        {/* tiny stepper marker like in the mock */}
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className="h-[3px] w-12 rounded-full bg-neutral-600/60 dark:bg-neutral-500" />
          <span className="h-[3px] w-12 rounded-full bg-neutral-700/60 dark:bg-neutral-700" />
        </div>

        {/* Top: logo row */}
        <div className="mb-4 flex items-start gap-4 sm:gap-6 md:gap-8">
          <ImageUploader
            value={form.logo}
            onChange={(file: File | null) =>
              setForm((f) => ({ ...f, logo: file }))
            }
            label="Company Logo"
            helperText={
              <>
                Min Dimension <span className="tabular-nums">150 × 150</span>px
              </>
            }
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
          {/* Business Portal Name */}
          <div className="space-y-1">
            <Label className="text-sm">Business Portal Name *</Label>
            <Input
              appearance="soft"
              placeholder="Enter Company or Brand Name"
              value={form.portalName}
              onBlur={() => onBlur('portalName')}
              onChange={(e) =>
                setForm((f) => ({ ...f, portalName: e.target.value }))
              }
            />
            {isInvalid('portalName') && (
              <p className="text-[13px] font-medium text-red-500">
                Business Portal Name is required
              </p>
            )}
          </div>

          {/* Business Username with fixed prefix (single-field look) */}
          <div className="space-y-1">
            <BusinessUsernameField
              prefix={USERNAME_PREFIX}
              value={form.username}
              onChange={(v) => setForm((f) => ({ ...f, username: v }))}
              onAvailabilityChange={setIsUsernameFree}
              validateOnBlurOnly
              className="space-y-1"
            />
            {isInvalid('username') && (
              <p className="text-[13px] font-medium text-red-500">
                Business Username is required
              </p>
            )}
          </div>

          {/* Phone block */}
          <div className="space-y-1">
            <Label className="mb-2 block text-sm">Phone Number</Label>
            <PhoneField
              appearance="soft"
              size="md"
              code={form.phoneCode}
              number={form.phoneNumber}
              onChange={(next) =>
                setForm((f) => ({
                  ...f,
                  phoneCode: next.code,
                  phoneNumber: next.number,
                }))
              }
            />
          </div>

          {/* Country + City & State */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
            {/* Country (stored as code; CountrySelect uses names) */}
            <div className="space-y-1 sm:col-span-6">
              <Label className="text-sm">Country *</Label>
              <CountrySelect
                label=""
                value={nameFromCode(form.country)}
                onChange={(countryName) => {
                  const code = codeFromName(countryName);
                  setForm((f) => ({ ...f, country: code }));
                  setTouched((t) => ({ ...t, country: true }));
                }}
                options={COUNTRY_OPTIONS}
                appearance="soft"
                size="md"
                radius="md"
                hideIcon={false}
                error={isInvalid('country') ? 'Country is required' : undefined}
              />
            </div>

            {/* City & State */}
            <div className="space-y-1 sm:col-span-6">
              <Label className="text-sm">City &amp; State *</Label>
              <CityStateField
                label=""
                value={form.cityState}
                onChange={(v) => setForm((f) => ({ ...f, cityState: v }))}
                restrictToCountryCode={form.country?.toLowerCase() || 'bd'}
                googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}
                appearance="soft"
                size="md"
                radius="md"
                error={
                  isInvalid('cityState')
                    ? 'Business Location is required'
                    : undefined
                }
              />
            </div>
          </div>

          {/* Footer buttons */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <Button type="button" variant="outline" size="lg" height="48px">
              Back
            </Button>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              height="48px"
              className="group"
              disabled={submitting}>
              <span className="mr-2">Continue</span>
              <ChevronRight className="transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

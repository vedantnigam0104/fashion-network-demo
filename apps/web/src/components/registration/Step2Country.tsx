// app/user-registration/Step2Location.tsx
'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import {
  Label,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Input,
} from '@shared/ui';
import { Errors, RegistrationForm } from '../profile/types';
import { getCountryCode } from '../profile/EditProfileOverview';
import { countries } from '@shared/ui/constants/countries';

const Autocomplete = dynamic(() => import('react-google-autocomplete'), {
  ssr: false,
}) as any;

type Props = {
  form: RegistrationForm;
  errors: Errors;
  setField: <K extends keyof RegistrationForm>(k: K, v: RegistrationForm[K]) => void;
  googleMapsApiKey?: string;
};

function Step2LocationInner({ form, errors, setField, googleMapsApiKey }: Props) {
  const ref = useRef<any>(null);
  const countryCode = getCountryCode(form.country!);

  return (
    <div>
      <div className="mb-4">
        <Label className="text-sm font-medium">Country *</Label>
        <Select value={form.country ?? ''} onValueChange={(v) => setField('country', v)}>
          <SelectTrigger className="bg-gray-100 [&>svg]:hidden">
            <SelectValue placeholder="Select Country" />
          </SelectTrigger>
          <SelectContent>
            {countries.map((c) => (
              <SelectItem key={c.name} value={c.name}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.country && <p className="text-sm text-red-500 mt-1">{errors.country}</p>}
      </div>

      <div className="mb-4">
        <Label className="text-sm font-medium">City & State *</Label>

        {googleMapsApiKey ? (
          <Autocomplete
            ref={ref}
            apiKey={googleMapsApiKey}
            onPlaceSelected={(place: any) => {
              const name = place?.formatted_address ?? place?.name ?? '';
              setField('cityState', name);
            }}
            options={{
              types: ['(cities)'],
              componentRestrictions: { country: countryCode ?? undefined },
              fields: ['address_components', 'geometry', 'name', 'formatted_address'],
            }}
            placeholder="Enter city and state"
            className="flex h-10 w-full rounded-md bg-gray-100 px-3 text-sm"
            defaultValue={form.cityState}
            disabled={!form.country}
          />
        ) : (
          <Input
            value={form.cityState}
            onChange={(e) => setField('cityState', (e.target as HTMLInputElement).value)}
            placeholder="Enter city and state"
            disabled={!form.country}
          />
        )}

        {errors.cityState && <p className="text-sm text-red-500 mt-1">{errors.cityState}</p>}
      </div>
    </div>
  );
}

export default React.memo(Step2LocationInner);

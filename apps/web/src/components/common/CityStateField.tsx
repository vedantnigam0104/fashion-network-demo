// packages/ui/CityStateField/CityStateField.tsx
'use client';

import * as React from 'react';
import Autocomplete from 'react-google-autocomplete';
import { Input } from '@shared/ui/Input';
import { Label } from '@shared/ui/Label/Label';
import { cn } from '@/lib/utils';

interface GooglePlace {
  address_components?: {
    long_name: string;
    short_name: string;
    types: string[];
  }[];
  name?: string;
}

export type CityStateFieldProps = {
  /** Controlled value */
  value: string;
  onChange: (value: string) => void;

  /** Variants for fallback <Input> (when no API key) */
  appearance?: React.ComponentProps<typeof Input>['appearance'];
  size?: React.ComponentProps<typeof Input>['size'];
  state?: React.ComponentProps<typeof Input>['state'];
  radius?: React.ComponentProps<typeof Input>['radius'];

  /** Google Places Autocomplete */
  googleMapsApiKey?: string;
  /** Lowercase ISO-2 country code to restrict (e.g., "in", "us") */
  restrictToCountryCode?: string;
  /** Matches current behavior when no country: 'bd' */
  defaultFallbackCountryCode?: string;

  /** UX */
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  id?: string;

  /** Styling hooks */
  className?: string;
  inputClassName?: string;
};

export const CityStateField: React.FC<CityStateFieldProps> = ({
  value,
  onChange,

  appearance = 'soft',
  size,
  state = 'default',
  radius,

  googleMapsApiKey,
  restrictToCountryCode,
  defaultFallbackCountryCode = 'bd',

  label = 'City & State *',
  placeholder = 'Enter city and state',
  disabled,
  error,
  id,

  className,
  inputClassName,
}) => {
  const autocompleteRef = React.useRef<any>(null);

  // Keep component restrictions in sync with country code
  React.useEffect(() => {
    if (!autocompleteRef.current?.autocomplete) return;
    const code = (
      restrictToCountryCode && restrictToCountryCode.length > 0
        ? restrictToCountryCode
        : defaultFallbackCountryCode
    ).toLowerCase();

    try {
      autocompleteRef.current.autocomplete.setComponentRestrictions({
        country: code,
      });
    } catch {
      // no-op; Radix or API inconsistencies shouldn't crash the UI
    }
  }, [restrictToCountryCode, defaultFallbackCountryCode]);

  const handlePlaceSelected = (place: GooglePlace) => {
    if (!place?.address_components) return;

    let displayValue = place.name || '';
    place.address_components.forEach((component) => {
      if (component.types[0] === 'administrative_area_level_1') {
        displayValue = displayValue + ' , ' + component.long_name;
      }
    });
    onChange(displayValue);
  };

  return (
    <div className={className}>
      {label ? (
        <Label
          htmlFor={id}
          className="text-sm font-medium text-gray-700 dark:text-neutral-200">
          {label}
        </Label>
      ) : null}

      {googleMapsApiKey ? (
        <Autocomplete
          ref={autocompleteRef}
          apiKey={googleMapsApiKey}
          onPlaceSelected={handlePlaceSelected}
          options={{
            types: ['(cities)'],
            componentRestrictions: {
              country: (
                restrictToCountryCode || defaultFallbackCountryCode
              ).toLowerCase(),
            },
            fields: ['address_components', 'geometry', 'name'],
          }}
          // Keep the exact visual tone you already use for the Google input
          className={cn(
            'flex h-10 w-full rounded-md bg-gray-100 px-3 text-sm text-neutral-800 focus:outline-none focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-neutral-700 dark:text-neutral-100',
            inputClassName,
          )}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange((e.target as HTMLInputElement).value)}
          disabled={disabled}
          id={id}
        />
      ) : (
        <Input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          appearance={appearance}
          size={size}
          state={state}
          radius={radius}
          placeholder={placeholder}
          disabled={disabled}
          className={inputClassName}
        />
      )}

      {error ? <p className="mt-1 text-[13px] text-red-500">{error}</p> : null}
    </div>
  );
};

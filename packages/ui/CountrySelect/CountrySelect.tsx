// packages/ui/CountrySelect/CountrySelect.tsx
'use client';

import * as React from 'react';
import { Label } from '../Label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../Select';
import { cn } from '../lib/utils';
import { countries as allCountries } from '../constants/countries';

type Country = { name: string; code: string };

export type CountrySelectProps = {
  /** Controlled value: country name */
  value: string;
  onChange: (countryName: string) => void;

  /** Data (defaults to shared countries) */
  options?: Country[];

  /** UX */
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  id?: string;

  /** Variants (optional; defaults keep current look) */
  appearance?: 'default' | 'soft' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  state?: 'default' | 'invalid' | 'success' | 'warning';
  radius?: 'sm' | 'md' | 'lg' | 'full';

  /** Styling hooks */
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
  itemClassName?: string;

  /** Hide the Radix chevron icon (current UI) */
  hideIcon?: boolean;
};

export const CountrySelect: React.FC<CountrySelectProps> = ({
  value,
  onChange,
  options = allCountries,
  label = 'Country *',
  placeholder = 'Select Country',
  disabled,
  error,
  id,

  // keep current soft look by default
  appearance = 'soft',
  size = 'md',
  state = 'default',
  radius = 'md',

  className,
  triggerClassName,
  contentClassName,
  itemClassName,
  hideIcon = true,
}) => {
  return (
    <div className={className}>
      {label ? (
        <Label
          htmlFor={id}
          className="text-sm font-medium text-gray-700 dark:text-neutral-200">
          {label}
        </Label>
      ) : null}

      <Select
        value={value}
        onValueChange={onChange}
        disabled={disabled}
        // preserve your key behavior if caller wants it
        key={`country-${value}`}>
        <SelectTrigger
          appearance={appearance}
          size={size}
          state={state}
          radius={radius}
          id={id}
          aria-label="Country"
          className={cn(hideIcon && '[&>svg]:hidden', triggerClassName)}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent
          appearance={appearance}
          radius={radius}
          className={contentClassName}>
          {options.map((c) => (
            <SelectItem
              key={c.name}
              value={c.name}
              appearance={appearance}
              size={size}
              className={itemClassName}>
              {c.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {error ? <p className="mt-1 text-[13px] text-red-500">{error}</p> : null}
    </div>
  );
};

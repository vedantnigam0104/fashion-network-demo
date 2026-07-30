'use client';

import * as React from 'react';
import { Input } from '../Input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../Select';
import { cn } from '@/lib/utils';

type CountryCodeOption = { v: string; l: string };

export type PhoneFieldProps = {
  code: string;
  number: string;
  onChange: (v: { code: string; number: string }) => void;

  /** Variant controls (mirrors <Input> and forwarded to <Select*>) */
  appearance?: React.ComponentProps<typeof Input>['appearance']; // 'default' | 'soft' | 'ghost'
  size?: React.ComponentProps<typeof Input>['size']; // 'sm' | 'md' | 'lg'
  state?: React.ComponentProps<typeof Input>['state']; // 'default' | 'invalid' | 'success' | 'warning'
  radius?: React.ComponentProps<typeof Input>['radius']; // 'sm' | 'md' | 'lg' | 'full'

  /** Select options and text */
  options?: CountryCodeOption[];
  codePlaceholder?: string;
  numberPlaceholder?: string;

  /** Disabled */
  disabled?: boolean;

  /** Layout & classes */
  className?: string;
  codeColSpanClass?: string; // default: "col-span-5"
  numberColSpanClass?: string; // default: "col-span-7"
  selectTriggerClassName?: string;
  inputClassName?: string;
  selectContentClassName?: string;
};

/** Default list (can be overridden via `options`) */
const DEFAULT_CODES: CountryCodeOption[] = [
  { v: '+91', l: 'India (+91)' },
  { v: '+1', l: 'United States (+1)' },
  { v: '+44', l: 'United Kingdom (+44)' },
  { v: '+971', l: 'UAE (+971)' },
];

export function PhoneField({
  code,
  number,
  onChange,

  // Keep current UI default consistent with the form
  appearance = 'soft',
  size,
  state = 'default',
  radius,

  options = DEFAULT_CODES,
  codePlaceholder = 'Select Country Code',
  numberPlaceholder = 'Enter phone number',

  disabled,

  className,
  codeColSpanClass = 'col-span-4',
  numberColSpanClass = 'col-span-8',
  selectTriggerClassName,
  inputClassName,
  selectContentClassName,
}: PhoneFieldProps) {
  return (
    <div className={cn('grid grid-cols-12 space-x-4', className)}>
      <div className={codeColSpanClass}>
        <Select
          value={code}
          onValueChange={(v) => onChange({ code: v, number })}
          disabled={disabled}>
          {/* Trigger now variant-aware */}
          <SelectTrigger
            appearance={appearance}
            size={size}
            state={state}
            radius={radius}
            className={selectTriggerClassName}
            aria-label="Country code">
            <SelectValue placeholder={codePlaceholder} />
          </SelectTrigger>

          {/* Content now variant-aware to match Trigger */}
          <SelectContent
            appearance={appearance}
            size={size}
            state={state}
            radius={radius}
            className={cn('max-h-72', selectContentClassName)}>
            {options.map((opt) => (
              <SelectItem
                key={opt.v}
                value={opt.v}
                appearance={appearance}
                size={size}>
                {opt.l}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className={numberColSpanClass}>
        <Input
          appearance={appearance}
          size={size}
          state={state}
          radius={radius}
          inputMode="numeric"
          placeholder={numberPlaceholder}
          value={number}
          disabled={disabled}
          onChange={(e) => onChange({ code, number: e.target.value })}
          className={inputClassName}
        />
      </div>
    </div>
  );
}

import React, { useMemo } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/ui';
import { ChevronDown } from 'lucide-react';

export type MonthSelectProps = {
  value: string;
  onChange(value: string): void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
};

export function MonthSelect({
  value,
  onChange,
  placeholder = 'Month',
  className,
  disabled,
}: MonthSelectProps) {
  const months = useMemo(
    () => [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    [],
  );

  const effectiveValue = value || 'Select';

  return (
    <Select
      value={effectiveValue}
      onValueChange={(v) => onChange(v === 'Select' ? '' : v)}
      disabled={disabled}>
      <SelectTrigger
        className={`flex h-10 w-full items-center justify-between rounded-md bg-neutral-100 px-3 text-sm text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100 ${className ?? ''}`}>
        <SelectValue placeholder={placeholder} />
        <ChevronDown className="h-4 w-4 opacity-50" />
      </SelectTrigger>
      <SelectContent className="dark:bg-neutral-700">
        {months.map((m) => (
          <SelectItem key={m} value={m}>
            {m}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default MonthSelect;

import React, { useMemo } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/ui';
import { ChevronDown } from 'lucide-react';

export type YearSelectProps = {
  value: string;
  onChange(value: string): void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  startYear?: number;
  endYear?: number;
};

export function YearSelect({
  value,
  onChange,
  placeholder = 'Year',
  className,
  disabled,
  startYear,
  endYear,
}: YearSelectProps) {
  const years = useMemo(() => {
    const current = new Date().getFullYear();
    const start = startYear ?? current;
    const end = endYear ?? current + 5;
    const list: string[] = [];
    for (let y = start; y <= end; y += 1) list.push(String(y));
    return list;
  }, [startYear, endYear]);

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
        {years.map((y) => (
          <SelectItem key={y} value={y}>
            {y}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default YearSelect;

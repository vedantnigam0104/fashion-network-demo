import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@shared/ui';
import { pad2 } from '@/src/lib/error-mapper';

export default function TimeSelect({
  value,
  onChange,
  className,
}: {
  value?: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  const options: { label: string; value: string }[] = [];
  for (let h = 0; h < 24; h++) {
    const hour12 = ((h + 11) % 12) + 1;
    const ampm = h < 12 ? 'AM' : 'PM';
    const label = `${pad2(hour12)}:00 ${ampm}`;
    options.push({ label, value: label });
  }

  return (
    <Select onValueChange={(v) => onChange(v)} value={value ?? ''}>
      <SelectTrigger className={`w-full border border-input ${className ?? ''}`}>
        <SelectValue placeholder="Select time" />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

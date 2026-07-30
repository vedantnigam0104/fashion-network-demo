// FILE: src/components/ui/DateTimePicker.tsx
import React from 'react';
import TimeSelect from './TimeSelect';
import { DatePicker } from '@shared/ui/DatePicker';

export default function DateTimePicker({
  date,
  time,
  onDateChange,
  onTimeChange,
  dateClassName,
  timeClassName,
  fromDate,
  onDateBlur,
  onTimeBlur,
}: {
  date?: string;
  time?: string;
  onDateChange: (d: string) => void;
  onTimeChange: (t: string) => void;
  dateClassName?: string;
  timeClassName?: string;
  fromDate?: string;
  onDateBlur?: () => void;
  onTimeBlur?: () => void;
}) {
  return (
    <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-2">
      <div>
        <DatePicker
          value={date ? new Date(date) : undefined}
          onChange={(d) => {
            if (d) {
              const yyyy = d.getFullYear();
              const mm = String(d.getMonth() + 1).padStart(2, '0');
              const dd = String(d.getDate()).padStart(2, '0');
              onDateChange(`${yyyy}-${mm}-${dd}`);
            }
          }}
          fromDate={fromDate ? new Date(fromDate) : undefined}
          className={dateClassName}
          onBlur={onDateBlur}
        />
      </div>

      <div>
        <TimeSelect
          value={time}
          onChange={onTimeChange}
          className={timeClassName}
        />
      </div>
    </div>
  );
}

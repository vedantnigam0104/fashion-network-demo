import {
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/ui';

const TimezoneSelect = ({
  value,
  onChange,
  errors,
}: {
  value?: string;
  onChange: (v: string) => void;
  errors?: string;
}) => {
  const options = [
    {
      label: 'Atlantic Standard Time (AST)',
      value: 'Atlantic Standard Time (AST)',
    },
    {
      label: 'Eastern Standard Time (EST)',
      value: 'Eastern Standard Time (EST)',
    },
    {
      label: 'Central Standard Time (CST)',
      value: 'Central Standard Time (CST)',
    },
    {
      label: 'Mountain Standard Time (MST)',
      value: 'Mountain Standard Time (MST)',
    },
    {
      label: 'Pacific Standard Time (PST)',
      value: 'Pacific Standard Time (PST)',
    },
    {
      label: 'Alaskan Standard Time (AKST)',
      value: 'Alaskan Standard Time (AKST)',
    },
    {
      label: 'Hawaii-Aleutian Standard Time (HST)',
      value: 'Hawaii-Aleutian Standard Time (HST)',
    },
    {
      label: 'Samoa Standard Time (UTC-11)',
      value: 'Samoa Standard Time (UTC-11)',
    },
    {
      label: 'Chamorro Standard Time (UTC+10)',
      value: 'Chamorro Standard Time (UTC+10)',
    },
  ];
  return (
    <div>
      <Label>Timezone *</Label>
      <Select onValueChange={(v) => onChange(v)} value={value ?? ''}>
        <SelectTrigger
          className={`border border-input bg-white dark:bg-[#242526]`}>
          <SelectValue placeholder="Select Timezone" />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {errors ? (
        <p className="mt-1 text-sm text-red-500">{errors}</p>
      ) : null}
    </div>
  );
};

export default TimezoneSelect;

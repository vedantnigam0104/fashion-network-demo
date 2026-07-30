# DateField Component

A common, reusable date picker built on top of **ShadCN's** `Calendar` and `Popover` components.  
It looks and behaves like your input fields, supports light/dark mode, and includes min/max, clear, and error states.

---

## Installation

Make sure you have installed ShadCN’s `calendar` and `popover` components:

```bash
npx shadcn add calendar popover
```

Then ensure you export them in your shared UI lib:

```ts
// packages/ui/index.ts
export * from './DateField';
```

---

## API

```ts
type DateFieldProps = {
  value: Date | null | undefined
  onChange: (date: Date | null) => void

  placeholder?: string            // default: 'MM/DD/YYYY'
  displayFormat?: string          // default: 'MM/dd/yyyy'
  className?: string              // wrapper container
  triggerClassName?: string       // trigger button style override
  contentClassName?: string       // popover panel style override
  disabled?: boolean
  required?: boolean
  error?: string                  // error helper text

  fromDate?: Date                 // min selectable date
  toDate?: Date                   // max selectable date
  disablePast?: boolean           // convenience: disables all past dates
  disableFuture?: boolean         // convenience: disables all future dates

  clearable?: boolean             // show "×" inside trigger to clear (default true)
  ariaLabel?: string              // optional accessible label
}
```

---

## Usage Examples

### Basic
```tsx
import { DateField } from '@shared/ui';

function Example() {
  const [date, setDate] = React.useState<Date | null>(null);

  return <DateField value={date} onChange={setDate} />;
}
```

---

### With Custom Display Format
```tsx
<DateField
  value={date}
  onChange={setDate}
  displayFormat="PPP"   // e.g., "Sep 06, 2025"
/>
```

---

### With Min/Max Constraints
```tsx
<DateField
  value={date}
  onChange={setDate}
  fromDate={new Date(2020, 0, 1)}     // Jan 01, 2020
  toDate={new Date(2030, 11, 31)}     // Dec 31, 2030
/>
```

---

### Disable Past or Future
```tsx
// Block all past dates
<DateField
  value={date}
  onChange={setDate}
  disablePast
/>

// Block all future dates
<DateField
  value={date}
  onChange={setDate}
  disableFuture
/>
```

---

### With Error State
```tsx
<DateField
  value={start}
  onChange={setStart}
  error={!start ? 'Start date is required' : undefined}
/>
```

---

### Clearable vs Non-Clearable
```tsx
// Default (clearable)
<DateField value={date} onChange={setDate} />

// Non-clearable
<DateField value={date} onChange={setDate} clearable={false} />
```

---

### Custom Styling
```tsx
<DateField
  value={date}
  onChange={setDate}
  triggerClassName="border-blue-500 focus-visible:ring-blue-400"
  contentClassName="rounded-lg shadow-xl"
/>
```

---

## Notes

- `onChange` always receives a `Date | null`.  
  If you need an ISO string, wrap this in your own hook or a small `DateFieldISO` component.
- Uses `date-fns` `format()` for display formatting.  
- Fully supports light and dark themes via Tailwind’s `dark:` classes.

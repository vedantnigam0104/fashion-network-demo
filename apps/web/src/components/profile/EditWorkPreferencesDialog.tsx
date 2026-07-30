'use client';

import { Button, MultiSelect } from '@shared/ui';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@shared/ui/Dialog/dialog';
import { Label } from '@shared/ui/Label/Label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/ui/Select/Select';
import * as React from 'react';

/* ---------------- Types ---------------- */
interface Option {
  label: string;
  value: string;
}

export interface WorkPreferencesData {
  // NOTE: badges-in-input (MultiSelect) except Preferred Job Location & Expertise Level
  compensationTypes: string[]; // MultiSelect (badged)
  professionalServices: string[]; // MultiSelect (badged) — up to 15
  preferredLocations: string[]; // Free-form chips (no badges-in-input) — up to 5
  expertiseLevel: string | ''; // Single Select (no badges-in-input)
  languages: string[]; // MultiSelect (badged) — up to 5
  unionMemberships: string[]; // MultiSelect (badged)
}

interface EditWorkPreferencesDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: WorkPreferencesData) => Promise<void>;
  initialData?: Partial<WorkPreferencesData>;
  isLoading?: boolean;
  googleMapsApiKey?: string;
}

/* ---------------- Lookup data (from your message) ---------------- */
const COMPENSATION_LOOKUPS: Option[] = [
  { label: 'Fixed Price', value: 'Fixed Price' },
  { label: 'Per Hour', value: 'Per Hour' },
  { label: 'Trade For Print', value: 'Trade For Print' },
  { label: 'Trade For Services', value: 'Trade For Services' },
  { label: 'Trade For Wardrobe', value: 'Trade For Wardrobe' },
  { label: 'Unpaid', value: 'Unpaid' },
];

const SERVICES_LOOKUPS: Option[] = [
  { label: 'Hair Dresser', value: 'Hair Dresser' },
  { label: 'Painter', value: 'Painter' },
];

const EXPERTISE_LOOKUPS: Option[] = [
  { label: 'Aspiring', value: 'Aspiring' },
  { label: 'Entry Level', value: 'Entry Level' },
  { label: 'Established', value: 'Established' },
  { label: 'Experienced', value: 'Experienced' },
  { label: 'Expert', value: 'Expert' },
];

const LANGUAGE_LOOKUPS: Option[] = [
  { label: 'English', value: 'English' },
  { label: 'French', value: 'French' },
];

const UNION_LOOKUPS: Option[] = [
  { label: 'ACTRA', value: 'ACTRA' },
  { label: 'AFM', value: 'AFM' },
  { label: 'AGMA', value: 'AGMA' },
  { label: 'AGVA', value: 'AGVA' },
  { label: 'BECTU', value: 'BECTU' },
  { label: 'Equity [Australia]', value: 'Equity [Australia]' },
  { label: 'Equity [Canada]', value: 'Equity [Canada]' },
  { label: 'Equity [Ireland]', value: 'Equity [Ireland]' },
  { label: 'Equity [New Zealand]', value: 'Equity [New Zealand]' },
  { label: 'Equity [U.K.]', value: 'Equity [U.K.]' },
  { label: 'Equity [U.S.]', value: 'Equity [U.S.]' },
  { label: 'Non Union', value: 'Non Union' },
  { label: 'SAG-AFTRA', value: 'SAG-AFTRA' },
  { label: 'UDA', value: 'UDA' },
];

/* ---------------- Limits ---------------- */
const LIMITS = {
  services: 15,
  locations: 5,
  languages: 5,
};

/* ---------------- Defaults ---------------- */
const DEFAULTS: WorkPreferencesData = {
  compensationTypes: [],
  professionalServices: [],
  preferredLocations: [],
  expertiseLevel: '',
  languages: [],
  unionMemberships: [],
};

/* -------------------- Main Component -------------------- */
const EditWorkPreferencesDialog: React.FC<EditWorkPreferencesDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  isLoading = false,
  googleMapsApiKey = 'AIzaSyD1gRjVZIM1HIfY3QUxfCqsaLP7KeStk_s',
}) => {
  const [form, setForm] = React.useState<WorkPreferencesData>({
    ...DEFAULTS,
    ...initialData,
  });
  const [submitting, setSubmitting] = React.useState(false);
  const loading = isLoading || submitting;

  React.useEffect(() => {
    if (isOpen) {
      setForm({ ...DEFAULTS, ...initialData });
    }
  }, [isOpen, initialData]);

  const set = <K extends keyof WorkPreferencesData>(
    key: K,
    value: WorkPreferencesData[K],
  ) => setForm((p) => ({ ...p, [key]: value }));

  const onSubmit = async () => {
    try {
      setSubmitting(true);
      await onSave(form);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        // only close when Radix asks to close; don't close on open
        if (!open) {
          onClose();
        }
      }}>
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="flex max-h-[90vh] max-w-[95vw] flex-col bg-white px-0 py-0 dark:bg-neutral-800 sm:max-w-[560px] md:max-w-[760px] lg:max-w-[920px]">
        {/* Header */}
        <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-800 sm:px-6 sm:py-[18px]">
          <DialogTitle className="text-left text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
            Add Work Preferences
          </DialogTitle>
        </DialogHeader>

        {/* Body */}
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 dark:scrollbar-track-neutral-700 dark:scrollbar-thumb-neutral-500 sm:gap-5 sm:p-6">
          {/* Compensation Type — MultiSelect with badges-in-input */}
          <div className="space-y-2">
            <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
              Compensation Type
            </Label>
            <MultiSelect
              options={COMPENSATION_LOOKUPS}
              value={form.compensationTypes}
              onChange={(next) => set('compensationTypes', next)}
              placeholder="Select Compensation Type…"
              className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100"
              contentClassName="max-h-64 overflow-y-auto dark:bg-neutral-700 dark:text-neutral-100"
              disabled={loading}
            />
          </div>

          {/* Professional Services — MultiSelect (badged, max 15) with custom values */}
          <div className="space-y-2">
            <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
              Professional Services{' '}
              <span className="text-neutral-400">(Add upto 15 services)</span>
            </Label>
            <MultiSelect
              options={SERVICES_LOOKUPS}
              value={form.professionalServices}
              onChange={(next) =>
                next.length <= LIMITS.services &&
                set('professionalServices', next)
              }
              placeholder="Select service…"
              maxItems={LIMITS.services}
              className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100"
              contentClassName="max-h-64 overflow-y-auto dark:bg-neutral-700 dark:text-neutral-100"
              disabled={loading}
              allowCustomValues={true}
            />
          </div>

          {/* Preferred Job Location — MultiSelect with Google Places integration */}
          <div className="space-y-2">
            <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
              Preferred Job Location{' '}
              <span className="text-neutral-400">(Add upto 5 location)</span>
            </Label>
            <MultiSelect
              options={form.preferredLocations.map((loc) => ({
                label: loc,
                value: loc,
              }))}
              value={form.preferredLocations}
              onChange={(next: string[]) =>
                next.length <= LIMITS.locations &&
                set('preferredLocations', next)
              }
              placeholder="City, State, Country"
              maxItems={LIMITS.locations}
              className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100"
              contentClassName="max-h-64 overflow-y-auto dark:bg-neutral-700 dark:text-neutral-100"
              disabled={loading}
              allowCustomValues={true}
              hideDropdownOnNoResults={true}
              loadOptions={async (query: string) => {
                if (!query.trim() || !googleMapsApiKey) {
                  return [];
                }

                // Return promise for Google Places suggestions
                return new Promise<{ label: string; value: string }[]>(
                  (resolve) => {
                    if (
                      typeof window === 'undefined' ||
                      !(window as any).google?.maps?.places
                    ) {
                      resolve([]);
                      return;
                    }

                    const service = new (
                      window as any
                    ).google.maps.places.AutocompleteService();
                    service.getPlacePredictions(
                      {
                        input: query,
                        types: ['(cities)'],
                      },
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      (predictions: any, status: any) => {
                        if (
                          status ===
                            (window as any).google.maps.places
                              .PlacesServiceStatus.OK &&
                          predictions
                        ) {
                          const options = predictions
                            .slice(0, 5)
                            .map((prediction: any) => ({
                              label: prediction.description,
                              value: prediction.description,
                            }));
                          resolve(options);
                        } else {
                          resolve([]);
                        }
                      },
                    );
                  },
                );
              }}
            />
          </div>

          {/* Expertise Level — Single Select (NO badges-in-input) */}
          <div className="space-y-2">
            <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
              Expertise Level
            </Label>
            <Select
              value={form.expertiseLevel}
              onValueChange={(v) => set('expertiseLevel', v)}
              disabled={loading}>
              <SelectTrigger className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100 [&>svg]:hidden">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent
                position="popper"
                side="bottom"
                align="start"
                sideOffset={6}
                className="z-[1001] max-h-64 min-w-[var(--radix-select-trigger-width)] overflow-y-auto dark:bg-neutral-700 dark:text-neutral-100">
                {EXPERTISE_LOOKUPS.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Language — MultiSelect (badged, max 5) with custom values */}
          <div className="space-y-2">
            <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
              Language{' '}
              <span className="text-neutral-400">(Add upto 5 languages)</span>
            </Label>
            <MultiSelect
              options={LANGUAGE_LOOKUPS}
              value={form.languages}
              onChange={(next) =>
                next.length <= LIMITS.languages && set('languages', next)
              }
              placeholder="Select languages…"
              maxItems={LIMITS.languages}
              className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100"
              contentClassName="max-h-64 overflow-y-auto dark:bg-neutral-700 dark:text-neutral-100"
              disabled={loading}
              allowCustomValues={true}
            />
          </div>

          {/* Union Membership — MultiSelect (badged) */}
          <div className="space-y-2">
            <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
              Union Membership
            </Label>
            <MultiSelect
              options={UNION_LOOKUPS}
              value={form.unionMemberships}
              onChange={(next) => set('unionMemberships', next)}
              placeholder="Select memberships…"
              className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100"
              contentClassName="max-h-64 overflow-y-auto dark:bg-neutral-700 dark:text-neutral-100"
              disabled={loading}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 border-t border-[#CED0D4] px-4 py-3 dark:border-neutral-800 sm:px-6 sm:py-[12px]">
          <div className="flex w-full gap-3 sm:w-[60%] md:w-[50%]">
            <Button
              onClick={onSubmit}
              disabled={loading}
              variant="black"
              size="sm"
              className="h-10 flex-1 leading-[36px] sm:h-auto">
              {loading ? 'Saving…' : 'Save'}
            </Button>
            <Button
              variant="secondary"
              onClick={onClose}
              disabled={loading}
              size="sm"
              className="h-10 flex-1 leading-[36px] sm:h-auto">
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditWorkPreferencesDialog;

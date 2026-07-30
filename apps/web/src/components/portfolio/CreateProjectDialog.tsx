'use client';

import * as React from 'react';
import {
  Button,
  Input,
  Label,
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from '@shared/ui';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogSeparator,
  DialogClose,
} from '@shared/ui/ThemedDialog';
import { cn } from '@shared/ui/lib/utils';
import { DropzoneImage } from '@shared/ui/DropzoneImage';
import { DatePicker } from '@shared/ui/DatePicker'; // your shadcn-calendar wrapper
import { MultiSelect, type Option } from '@shared/ui/MultiSelect';
import InviteCollaboratorDialog from './InviteCollaboratorDialog';
import { X } from 'lucide-react';
import Autocomplete from 'react-google-autocomplete';

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onPublish?: (payload: Record<string, any>) => Promise<void> | void;
  onSaveDraft?: (payload: Record<string, any>) => Promise<void> | void;

  /** Optional: pass explicitly; falls back to env NEXT_PUBLIC_GOOGLE_MAPS_API_KEY */
  googleMapsApiKey?: string;

  /** Optional: Restrict Autocomplete by country code(s), e.g. 'in' or ['in','us'] */
  locationCountryRestriction?: string | string[];
}

const CATEGORIES: Option[] = [
  { label: 'Fashion Design', value: 'fashion_design' },
  { label: 'Illustration', value: 'illustration' },
  { label: 'Modeling', value: 'modeling' },
  { label: 'Photography', value: 'photography' },
  { label: 'Videography', value: 'videography' },
];

const SKILL_OPTIONS: Option[] = [
  { label: 'Kids Wear', value: 'kids_wear' },
  { label: "Men's Wear", value: 'mens_wear' },
  { label: "Women's Wear", value: 'womens_wear' },
];

const TOOL_OPTIONS: Option[] = [
  { label: 'Coral', value: 'coral' },
  { label: 'Magento', value: 'magento' },
];

// ---- Location types ----
interface LocationData {
  placeId?: string;
  name?: string;
  formattedAddress?: string;
  lat?: number;
  lng?: number;
  country?: string; // long name
  countryCode?: string; // short name (e.g., IN, US)
  state?: string; // administrative_area_level_1
  city?: string; // locality or sublocality
  raw?: any; // full place object if you want to persist/debug
}

type Errors = Partial<
  Record<'title' | 'category' | 'skills' | 'thumb', string>
>;

export default function CreateProjectDialog({
  open,
  onOpenChange,
  onPublish,
  onSaveDraft,
  googleMapsApiKey = 'AIzaSyD1gRjVZIM1HIfY3QUxfCqsaLP7KeStk_s',
  locationCountryRestriction,
}: Props) {
  // File
  const [thumb, setThumb] = React.useState<File | null>(null);

  // Form fields
  const [title, setTitle] = React.useState('');
  const [category, setCategory] = React.useState<string>('');
  const [description, setDescription] = React.useState('');
  const [skills, setSkills] = React.useState<string[]>([]);
  const [tools, setTools] = React.useState<string[]>([]);
  // Location: text shown + structured data for payload
  const [locationText, setLocationText] = React.useState('');
  const [locationData, setLocationData] = React.useState<LocationData | null>(
    null,
  );

  const [startDate, setStartDate] = React.useState<Date | null>(null);
  const [endDate, setEndDate] = React.useState<Date | null>(null);

  // Collaborators (async MultiSelect)
  const [collabs, setCollabs] = React.useState<string[]>([]);
  const [inviteOpen, setInviteOpen] = React.useState(false);

  const [errors, setErrors] = React.useState<Errors>({});
  const descLeft = 256 - description.length;

  function validate(): boolean {
    const e: Errors = {};
    if (!title.trim()) {
      e.title = 'Project title is required';
    }
    if (!category) {
      e.category = 'Select Project Category';
    }
    if (skills.length === 0) {
      e.skills = 'Please Enter Genres Types';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function toPayload() {
    return {
      title,
      category,
      description,
      skills,
      tools,
      // include both the display text and structured location
      locationText, // what the user sees
      location: locationData, // parsed from Places
      startDate: startDate?.toISOString() ?? null,
      endDate: endDate?.toISOString() ?? null,
      collaborators: collabs,
      // thumbnail file can be sent via multipart or separately
    };
  }

  async function handlePublish() {
    if (!validate()) {
      return;
    }
    await onPublish?.(toPayload());
    onOpenChange(false);
  }

  async function handleDraft() {
    await onSaveDraft?.(toPayload());
    onOpenChange(false);
  }

  // Async loader for collaborators MultiSelect (debounced internally by the component)
  const loadCollaborators = React.useCallback(async (q: string) => {
    if (!q) {
      return [];
    }
    return Array.from({ length: 5 }).map((_, i) => ({
      label: `${q} user ${i + 1}`,
      value: `u_${q}_${i + 1}`,
    }));
  }, []);

  // ---- Autocomplete helpers ----
  const parsePlace = (place: any): LocationData => {
    if (!place) {
      return {};
    }
    const components = place.address_components || [];
    const byType = (t: string) =>
      components.find((c: any) => (c.types || []).includes(t));

    const countryComp = byType('country');
    const stateComp = byType('administrative_area_level_1');
    const cityComp =
      byType('locality') ||
      byType('sublocality') ||
      byType('administrative_area_level_2');

    const lat = place.geometry?.location?.lat?.();
    const lng = place.geometry?.location?.lng?.();

    return {
      placeId: place.place_id,
      name: place.name ?? '',
      formattedAddress: place.formatted_address ?? '',
      lat: typeof lat === 'function' ? lat() : lat,
      lng: typeof lng === 'function' ? lng() : lng,
      country: countryComp?.long_name,
      countryCode: countryComp?.short_name,
      state: stateComp?.long_name,
      city: cityComp?.long_name,
      raw: place,
    };
  };

  const apiKey =
    googleMapsApiKey || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  // Options for Autocomplete
  const autoOptions: any = {
    // You can switch to ['geocode'] if you want broader addresses;
    // '(cities)' keeps results clean for your use case.
    types: ['(cities)'],
    fields: [
      'address_components',
      'geometry',
      'name',
      'formatted_address',
      'place_id',
    ],
    componentRestrictions: locationCountryRestriction
      ? { country: locationCountryRestriction as any }
      : undefined,
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent size="md">
          <DialogHeader className="px-6 py-4">
            <div className="flex justify-between">
              <DialogTitle className="text-lg font-semibold">
                Add project details
              </DialogTitle>
              <DialogClose asChild>
                <button
                  aria-label="Close"
                  className="rounded-full p-1 text-neutral-500 hover:bg-neutral-200 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100">
                  <X className="h-6 w-6" />
                </button>
              </DialogClose>
            </div>
          </DialogHeader>
          <DialogSeparator />

          <div className="grid max-h-[70vh] grid-cols-1 gap-6 gap-x-10 overflow-auto p-6 md:grid-cols-2">
            {/* LEFT */}
            <div className="space-y-4 md:space-y-6">
              <DropzoneImage
                value={thumb}
                onChange={setThumb}
                helper=" "
                error={errors.thumb}
                className="h-[260px]"
              />

              <div>
                <Label className="mb-1 block text-sm font-medium">
                  Project Title *
                </Label>
                <Input
                  placeholder="Trendsapio"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={cn(errors.title && 'border-red-500')}
                  appearance="soft"
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-500">{errors.title}</p>
                )}
              </div>

              <div>
                <Label className="mb-1 block text-sm font-medium">
                  Project Category *
                </Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger
                    className={cn(
                      errors.category && 'border-red-500',
                      'dark:bg-neutral-700',
                    )}>
                    <SelectValue placeholder="Select Project Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-500">{errors.category}</p>
                )}
              </div>

              <div>
                <Label className="mb-1 block text-sm font-medium">
                  Project Description
                </Label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value.slice(0, 256))}
                  rows={2}
                  placeholder="Please write something about your project."
                  className={cn(
                    'w-full rounded-md border border-neutral-200 bg-white p-3 text-sm',
                    'placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-300',
                    'dark:border-neutral-700 dark:bg-neutral-700 dark:placeholder:text-neutral-500',
                  )}
                />
                <div className="mt-1 flex items-center justify-between">
                  {/* <span className="text-xs text-neutral-500" /> */}
                  <span className="text-sm text-neutral-500">
                    {descLeft} characters left (256 Limit)
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-4 md:space-y-6">
              <div>
                <Label className="mb-1 block text-sm font-medium">
                  Skills/Genres*
                </Label>
                <MultiSelect
                  value={skills}
                  onChange={setSkills}
                  options={SKILL_OPTIONS}
                  placeholder="Select upto 30 tags..."
                  maxItems={30}
                  //   fixedHelperText="Select upto 30 tags..."
                  className={cn(errors.skills && 'border-red-500')}
                />
                {errors.skills && (
                  <p className="mt-1 text-sm text-red-500">{errors.skills}</p>
                )}
              </div>

              <div>
                <Label className="mb-1 block text-sm font-medium">
                  Tools/Technologies
                </Label>
                <MultiSelect
                  value={tools}
                  onChange={setTools}
                  options={TOOL_OPTIONS}
                  placeholder="Select upto 20 tags..."
                  maxItems={20}
                  //   fixedHelperText="Select upto 20 tags..."
                />
              </div>

              <div>
                <Label className="mb-1 block text-sm font-medium">
                  Location
                </Label>

                {/* Autocomplete replaces Input */}
                <Autocomplete
                  apiKey={apiKey}
                  onPlaceSelected={(place) => {
                    const parsed = parsePlace(place);
                    setLocationData(parsed);

                    // Choose what you want user to see in the field:
                    const display =
                      parsed.formattedAddress ||
                      `${parsed.name ?? ''}${parsed.state ? `, ${parsed.state}` : ''}`;
                    setLocationText(display || '');
                  }}
                  onChange={(e) => {
                    // keep it controlled for user typing
                    const val = (e.target as HTMLInputElement).value;
                    setLocationText(val);
                    // if they edit manually, clear structured data until a real place is selected
                    setLocationData(null);
                  }}
                  options={autoOptions}
                  // Make it look like your Input
                  className={cn(
                    'flex h-10 w-full rounded-md bg-gray-100 px-3 text-sm text-neutral-800',
                    'disabled:cursor-not-allowed disabled:opacity-50',
                    'dark:bg-neutral-700 dark:text-neutral-100',
                  )}
                  placeholder="Enter city and state"
                  defaultValue={locationText}
                  // value prop is supported in v2.7.x (controlled).
                  // If your version behaves better with defaultValue, keep as above; otherwise:
                  // value={locationText}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="mb12 block text-sm font-medium">
                    Start Date
                  </Label>
                  <DatePicker value={startDate} onChange={setStartDate} />
                </div>
                <div>
                  <Label className="mb12 block text-sm font-medium">
                    Completion Date
                  </Label>
                  <DatePicker value={endDate} onChange={setEndDate} />
                </div>
              </div>

              <div>
                <Label className="mb12 block text-sm font-medium">
                  Collaborators{' '}
                  <span className="text-neutral-600 dark:text-neutral-500">
                    (Who helped you on this project?)
                  </span>
                </Label>
                <MultiSelect
                  value={collabs}
                  onChange={setCollabs}
                  options={[]} // ignored when loadOptions is provided
                  placeholder="Add Collaborators by name or username"
                  loadOptions={loadCollaborators}
                  debounceMs={350}
                  //   fixedHelperText="Type to search collaborators"
                  maxItems={30}
                />
                <div className="mt-3">
                  <Button
                    variant="outline"
                    className="rounded-full bg-white text-neutral-900 hover:bg-neutral-50 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
                    onClick={() => setInviteOpen(true)}>
                    Invite Collaborator to Trendsapio
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <DialogSeparator />
          <DialogFooter className="flex items-center justify-between gap-3 px-6 py-3">
            <Button onClick={handlePublish} variant="primary">
              Publish
            </Button>
            <Button variant="outline" onClick={handleDraft}>
              Save Draft
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reused modal: thin wrapper around your existing InviteOtherModal */}
      <InviteCollaboratorDialog
        open={inviteOpen}
        onOpenChange={setInviteOpen}
        onSend={async (emails) => {
          // await fetch('/api/invite', { method: 'POST', body: JSON.stringify({ emails }) });
          console.log('invite:', emails);
        }}
      />
    </>
  );
}

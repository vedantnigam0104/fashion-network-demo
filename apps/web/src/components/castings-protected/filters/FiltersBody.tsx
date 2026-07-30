import { type FiltersState } from '@/src/types/castings';
import {
  Checkbox,
  DualRangeSlider,
  Input,
  MultiSelect,
  PillRow,
} from '@shared/ui';
import React from 'react';

export const PRODUCTION_OPTIONS = [
  { label: 'Film', value: 'Film' },
  { label: 'Modeling', value: 'Modeling' },
  { label: 'Music Video', value: 'Music Video' },
  { label: 'Photoshoot', value: 'Photoshoot' },
  { label: 'Promo Event', value: 'Promo Event' },
  { label: 'Runway Shoot', value: 'Runway Shoot' },
  { label: 'TV Commercials', value: 'TV Commercials' },
  { label: 'Voiceover', value: 'Voiceover' },
];

function FiltersBody({
  value,
  onChange,
}: {
  value: FiltersState;
  onChange: (f: FiltersState) => void;
}) {
  const set = <K extends keyof FiltersState>(k: K, v: FiltersState[K]) =>
    onChange({ ...value, [k]: v });

  const SKILL_OPTIONS = [
    { label: 'Fashion Designing', value: 'Fashion Designing' },
    { label: 'Sewist', value: 'Sewist' },
    { label: 'Others', value: 'Others' },
  ];

  const UNION_STATUSES = [
    'ACTRA',
    'AFM',
    'AGMA',
    'AGVA',
    'BECTU',
    'Equity [Australia]',
    'Equity [Canada]',
    'Equity [Ireland]',
    'Equity [New Zealand]',
    'Equity [U.K.]',
    'Equity [U.S.]',
    'Non Union',
    'SAG-AFTRA',
    'UDA',
  ] as const;

  return (
    <div className="space-y-6">
      {/* Gender Pills */}
      <Section title="Gender" className="pt-4">
        <PillRow
          options={[
            'Female',
            'Male',
            'Non-Binary',
            'Trans Female',
            'Trans Male',
          ]}
          value={value.genders}
          onToggle={(opt) => {
            const has = value.genders.includes(opt as any);
            set(
              'genders',
              has
                ? value.genders.filter((g) => g !== (opt as any))
                : [...value.genders, opt as any],
            );
          }}
        />
      </Section>

      {/* Age Dual Slider */}
      <Section title="Age">
        <DualRangeSlider
          min={16}
          max={100}
          value={[value.startAge, value.endAge]}
          onChange={([a, b]) => {
            set('startAge', a);
            set('endAge', b);
          }}
        />
      </Section>

      {/* Location + Remote */}
      <Section title="Location">
        <label className="absolute right-0 top-0 flex cursor-pointer items-center gap-2 text-sm">
          <Checkbox
            checked={!!value.remoteOnly}
            onCheckedChange={(checked) =>
              set('remoteOnly', checked ? true : null)
            }
          />
          Remote Only
        </label>

        <div className="flex items-center gap-3">
          <Input
            placeholder="Type a city"
            value={value.location}
            onChange={(e) => set('location', e.target.value)}
            className="h-10 border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-gray-600 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-800"
          />
        </div>
      </Section>

      {/* Production Type (multi select) */}
      <Section title="Production Type">
        <MultiSelect
          options={PRODUCTION_OPTIONS}
          value={value.productionTypes}
          onChange={(next) => set('productionTypes', next)}
          placeholder="Select Industries..."
          className="bg-neutral-100 dark:bg-neutral-700"
          maxDropdownHeight={280}
        />
      </Section>

      {/* Compensation */}
      <Section title="Compensation Type">
        <div className="space-y-2">
          {(['Paid', 'Unpaid'] as const).map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={value.compensation.includes(opt)}
                onCheckedChange={(checked) =>
                  set(
                    'compensation',
                    checked
                      ? [...value.compensation, opt]
                      : value.compensation.filter((c) => c !== opt),
                  )
                }
              />
              {opt}
            </label>
          ))}
        </div>
      </Section>

      {/* Skill(s) */}
      <Section title="Skill(s)">
        <MultiSelect
          options={SKILL_OPTIONS}
          value={value.skills}
          onChange={(next) => set('skills', next)}
          placeholder="Select Skills Type..."
          className="bg-neutral-100 dark:bg-neutral-700"
          maxDropdownHeight={280}
        />
      </Section>

      {/* Professional Role */}
      <Section title="Professional Role">
        <Input
          placeholder="Select Professional Role..."
          className="h-10 cursor-not-allowed bg-neutral-100 dark:bg-neutral-700"
        />
      </Section>

      {/* Unions */}
      <Section title="Union Membership Status">
        <div className="max-h-[200px] space-y-2 overflow-auto pr-2">
          {UNION_STATUSES.map((u) => (
            <label key={u} className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={value.unions.includes(u)}
                onCheckedChange={(checked) =>
                  set(
                    'unions',
                    checked
                      ? [...value.unions, u]
                      : value.unions.filter((x) => x !== u),
                  )
                }
              />
              {u}
            </label>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  children,
  className = '',
}: React.PropsWithChildren<{ title: string; className?: string }>) {
  return (
    <div className={`relative ${className}`}>
      <h4 className="mb-3 text-sm font-semibold">{title}</h4>
      {children}
      <div className="mb-4 mt-6 h-px w-full border-b border-neutral-200 dark:border-neutral-700" />
    </div>
  );
}

export default FiltersBody;

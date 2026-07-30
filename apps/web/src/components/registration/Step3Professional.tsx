// app/user-registration/Step3Professional.tsx
'use client';

import React from 'react';
import { Label, Checkbox, MultiSelect } from '@shared/ui';
import { Errors, RegistrationForm } from '../profile/types';
import { businessIndustriesList, ProfessionsTitlesList } from '@shared/ui/constants/global-const';

type Props = {
  form: RegistrationForm;
  errors: Errors;
  setField: <K extends keyof RegistrationForm>(k: K, v: RegistrationForm[K]) => void;
};

function Step3ProfessionalInner({ form, errors, setField }: Props) {
  return (
    <div>
      <div className="mb-4">
        <Label className="text-sm font-medium">
          Creative Professional Title (You can add up to 5 titles)
        </Label>
        <MultiSelect
          options={ProfessionsTitlesList.map((x) => ({ label: x, value: x }))}
          value={form.professionalTitles}
          onChange={(next: string[]) => setField('professionalTitles', next)}
          placeholder="Select professional title"
          maxItems={5}
        />
        <div className="mt-2">
          <label className="inline-flex items-center gap-2">
            <Checkbox checked={false} />
            <span className="text-sm">Other Professions</span>
          </label>
        </div>
      </div>

      <div className="mb-4">
        <Label className="text-sm font-medium">
          Creative Industry Category (You can add up to 3 industries)
        </Label>
        <MultiSelect
          options={businessIndustriesList.map((x) => ({ label: x, value: x }))}
          value={form.businessIndustries}
          onChange={(next: string[]) => setField('businessIndustries', next)}
          placeholder="Select business industry"
          maxItems={3}
        />
        <div className="mt-2">
          <label className="inline-flex items-center gap-2">
            <Checkbox checked={false} />
            <span className="text-sm">Other Categories</span>
          </label>
        </div>
      </div>
    </div>
  );
}

export default React.memo(Step3ProfessionalInner);

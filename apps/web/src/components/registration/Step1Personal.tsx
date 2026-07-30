// app/user-registration/Step1Personal.tsx
'use client';

import React from 'react';
import {
  Input,
  Label,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@shared/ui';
import { Errors, RegistrationForm } from '../profile/types';
import { days, months, years } from '../profile/AddBasicDetailDialog';
import { Genders } from '@shared/ui/constants/global-const';

type Props = {
  form: RegistrationForm;
  errors: Errors;
  setField: <K extends keyof RegistrationForm>(k: K, v: RegistrationForm[K]) => void;
};

function Step1PersonalInner({ form, errors, setField }: Props) {
  return (
    <div>
      <div className="mb-4">
        <Label className="text-sm font-medium">Username</Label>
        <Input
          name="username"
          value={form.username}
          onChange={(e) => setField('username', (e.target as HTMLInputElement).value)}
          placeholder="Enter username"
        />
        {errors.username && <p className="text-sm text-red-500 mt-1">{errors.username}</p>}
      </div>

      <div className="mb-4 grid grid-cols-2 gap-4">
        <div>
          <Label className="text-sm font-medium">First Name</Label>
          <Input
            name="firstName"
            value={form.firstName}
            onChange={(e) => setField('firstName', (e.target as HTMLInputElement).value)}
            placeholder="Enter your first name"
          />
          {errors.firstName && <p className="text-sm text-red-500 mt-1">{errors.firstName}</p>}
        </div>

        <div>
          <Label className="text-sm font-medium">Last Name</Label>
          <Input
            name="lastName"
            value={form.lastName}
            onChange={(e) => setField('lastName', (e.target as HTMLInputElement).value)}
            placeholder="Enter your last name"
          />
          {errors.lastName && <p className="text-sm text-red-500 mt-1">{errors.lastName}</p>}
        </div>
      </div>

      <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        <div>
          <Label className="text-sm font-normal">Date of Birth</Label>
          <div className="grid grid-cols-3 gap-3 mt-2">
            <Select value={form.dobMonth ?? ''} onValueChange={(v) => setField('dobMonth', v)}>
              <SelectTrigger className="bg-gray-100">
                <SelectValue placeholder="Month" />
              </SelectTrigger>
              <SelectContent>
                {months.map((m, idx) => (
                  <SelectItem key={m} value={(idx + 1).toString().padStart(2, '0')}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={form.dobDate ?? ''} onValueChange={(v) => setField('dobDate', v)}>
              <SelectTrigger className="bg-gray-100">
                <SelectValue placeholder="Date" />
              </SelectTrigger>
              <SelectContent>
                {days.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={form.dobYear ?? ''} onValueChange={(v) => setField('dobYear', v)}>
              <SelectTrigger className="bg-gray-100">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                {years.map((y) => (
                  <SelectItem key={y} value={y}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {errors.dob && <p className="text-sm text-red-500 mt-1">{errors.dob}</p>}
        </div>

        <div>
          <Label className="text-sm font-normal">Gender *</Label>
          {/* gender values are strings now */}
          <Select value={form.gender ?? ''} onValueChange={(v) => setField('gender', v)}>
            <SelectTrigger className="bg-gray-100">
              <SelectValue placeholder="Select Gender" />
            </SelectTrigger>
            <SelectContent>
              {Genders.map((g) => (
                <SelectItem key={g.id} value={`${g.id}`}>
                  {g.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.gender && <p className="text-sm text-red-500 mt-1">{errors.gender}</p>}
        </div>
      </div>
    </div>
  );
}

export default React.memo(Step1PersonalInner);

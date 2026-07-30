// app/user-registration/page.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Errors, RegistrationForm } from '@/src/components/profile/types';
import Step1Personal from '@/src/components/registration/Step1Personal';
import Step2Country from '@/src/components/registration/Step2Country';
import Step3Professional from '@/src/components/registration/Step3Professional';
import { Button } from '@shared/ui';
import TrendsapioLogo from '@/src/assets/svg/TrendsapioLogo';
import TrendsapioFullLogo from '@/src/assets/svg/TrendsapioFullLogo';

// initial form
const initialForm: RegistrationForm = {
  username: '',
  firstName: '',
  lastName: '',
  dobMonth: undefined,
  dobDate: undefined,
  dobYear: undefined,
  gender: undefined,
  country: undefined,
  cityState: '',
  professionalTitles: [],
  businessIndustries: [],
};

export default function RegistrationPage() {
  const [form, setForm] = useState<RegistrationForm>({ ...initialForm });
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const googleMapsApiKey = 'AIzaSyD1gRjVZIM1HIfY3QUxfCqsaLP7KeStk_s';

  const setField = <K extends keyof RegistrationForm>(
    k: K,
    v: RegistrationForm[K],
  ) => {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => {
      const copy = { ...p };
      delete copy[k];
      if (k === 'dobMonth' || k === 'dobDate' || k === 'dobYear')
        {delete copy['dob'];}
      return copy;
    });
  };

  const validateStep1 = () => {
    const e: Errors = {};
    if (!form.username?.trim()) e.username = 'Username is required';
    if (!form.firstName?.trim()) e.firstName = 'First Name is required';
    if (!form.lastName?.trim()) e.lastName = 'Last Name is required';
    if (!form.gender) e.gender = 'Gender is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Errors = {};
    if (!form.country) e.country = 'Country is required';
    if (!form.cityState?.trim()) e.cityState = 'Please select City/State';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep3 = () => {
    // nothing required
    setErrors((p) => {
      const copy = { ...p };
      delete copy.professionalTitles;
      delete copy.businessIndustries;
      return copy;
    });
    return true;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!validateStep1()) return;
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!validateStep2()) return;
      setStep(3);
      return;
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async () => {
    if (!validateStep1()) {
      setStep(1);
      return;
    }
    if (!validateStep2()) {
      setStep(2);
      return;
    }
    if (!validateStep3()) {
      setStep(3);
      return;
    }

    setIsSubmitting(true);
    try {
      console.log('submit', form);
      await new Promise((r) => setTimeout(r, 600));
      alert('Created (demo). Check console.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-neutral-900">
      <aside className="hidden w-1/2 items-center justify-center bg-[rgba(0,0,0,0.02)] lg:flex">
        <div className="w-3/4 max-w-[420px]">
          <div className="relative h-[360px] w-full">
            <div
              className="block lg:hidden"
              onClick={() => (window.location.href = '/')}>
              <TrendsapioLogo />
            </div>
            {/* Show TrendsapioFullLogo for screens 1025px and above */}
            <div
              className="hidden invert dark:invert-0 lg:block"
              onClick={() => (window.location.href = '/')}>
              <TrendsapioFullLogo />
            </div>
          </div>
        </div>
      </aside>

      <main className="flex flex-1 items-center justify-center px-6">
        <div className="w-full max-w-2xl">
          <div className="mb-8 flex items-center gap-3">
            <div className="h-1 flex-1 overflow-hidden rounded bg-neutral-200">
              <div
                className="h-1 bg-black transition-all dark:bg-white"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
            <div className="w-44 text-right text-sm text-neutral-500">
              Step {step} of 3
            </div>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-sm dark:bg-neutral-800">
            <h2 className="mb-6 text-lg font-semibold">Create your profile</h2>

            {step === 1 && (
              <Step1Personal form={form} errors={errors} setField={setField} />
            )}

            {step === 2 && (
              <Step2Country
                form={form}
                errors={errors}
                setField={setField}
                googleMapsApiKey={googleMapsApiKey}
              />
            )}

            {step === 3 && (
              <Step3Professional
                form={form}
                errors={errors}
                setField={setField}
              />
            )}

            <div className="mt-8 flex items-center justify-between">
              {step > 1 ? (
                <Button
                  variant="outline"
                  className="py-1.5"
                  onClick={handleBack}>
                  Back
                </Button>
              ) : (
                <div />
              )}

              <div className="flex items-center gap-3">
                {step < 3 ? (
                  <Button className="py-1.5" onClick={handleNext}>
                    Continue &raquo;
                  </Button>
                ) : (
                  <Button
                    className="py-1.5"
                    onClick={handleSubmit}
                    disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create Profile'}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

'use client';

import { Button, IconButton, Input } from '@shared/ui';
import { countries } from '@shared/ui/constants/countries';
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
import { Check, Copy } from 'lucide-react';
import React, { useEffect, useState } from 'react';

type CountryName = (typeof countries)[number]['name'];

export interface ContactCardData {
  profileUrl: string;
  addressLine: string;
  country: CountryName | '';
  state: string;
  city: string;
  zipCode: string;
  email: string;
  phoneCountry: CountryName | '';
  phoneNumber: string;
  userId?: string | number;
}

interface ValidationErrors {
  addressLine?: string;
  country?: string;
  state?: string;
  city?: string;
  zipCode?: string;
  email?: string;
  phoneCountry?: string;
  phoneNumber?: string;
}

interface EditContactCardDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: any;
  initialData?: Partial<ContactCardData>;
  isLoading?: boolean;
}

const DEFAULTS: ContactCardData = {
  profileUrl: '',
  addressLine: '',
  country: '',
  state: '',
  city: '',
  zipCode: '',
  email: '',
  phoneCountry: '',
  phoneNumber: '',
};

// basic email sanity check
const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Phone rules: only digits allowed, and exactly 10 digits
const NON_DIGIT_RX = /[^0-9]/; // for "alphabets/special characters not allowed"
const TEN_DIGIT_RX = /^\d{10}$/; // for "should be in 10 digits"

const EditContactCardDialog: React.FC<EditContactCardDialogProps> = ({
  isOpen,
  onClose,
  onUpdate,
  initialData,
  isLoading = false,
}) => {
  const [form, setForm] = useState<ContactCardData>({
    ...DEFAULTS,
    ...initialData,
  });
  const [errors, setErrors] = useState<any>({});
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false); // internal loading

  const loading = isLoading || submitting;

  useEffect(() => {
    if (isOpen) {
      setForm({ ...DEFAULTS, ...initialData });
      setErrors({});
      setCopied(false);
    }
  }, [isOpen, initialData]);

  const handleChange = <K extends keyof ContactCardData>(
    key: K,
    value: ContactCardData[K],
  ) => {
    setForm((p) => ({ ...p, [key]: value }));
    if (errors[key]) {
      setErrors((e: any) => ({ ...e, [key]: undefined }));
    }
    if (key === 'country') {
      setForm((p) => ({ ...p, state: '' })); // keep this reset, harmless with input
    }
  };

  const validate = () => {
    const next: ValidationErrors = {};
    // Email
    if (form.email && !EMAIL_RX.test(form.email.trim())) {
      next.email = 'Please enter valid email address';
    }
    // Phone
    if (form.phoneNumber) {
      const raw = form.phoneNumber.trim();
      if (NON_DIGIT_RX.test(raw)) {
        next.phoneNumber = 'Alphabets and Special characters are not allowed.';
      } else if (!TEN_DIGIT_RX.test(raw)) {
        next.phoneNumber = 'Phone number should be in 10 digits.';
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async () => {
    if (!validate()) {
      return;
    }
    try {
      setSubmitting(true);
      await onUpdate(form); // parent handles API call
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/${initialData?.userId || ''}`,
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* empty */
    }
  };

  const getDialCode = (name: string) =>
    countries.find((c) => c.name === name)?.dialCode ?? '';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex max-h-[90vh] max-w-[95vw] flex-col bg-white px-0 py-0 dark:bg-neutral-800 sm:max-w-[560px] md:max-w-[760px] lg:max-w-[920px]">
        {/* Header */}
        <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-800 sm:px-6 sm:py-[18px]">
          <DialogTitle className="text-left text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
            Edit Contact Card
          </DialogTitle>
        </DialogHeader>

        {/* Body */}
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 dark:scrollbar-track-neutral-700 dark:scrollbar-thumb-neutral-500 sm:gap-5 sm:p-6">
          {/* Trendsetter Profile link (readonly with copy) */}
          <div className="space-y-2">
            <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
              Trendsetter Profile
            </Label>
            <div className="flex items-center gap-2">
              <Input
                readOnly
                placeholder={`${window.location.origin}/${initialData?.userId || ''}`}
                appearance="soft"
                className="flex-1"
                disabled={loading}
              />
              <IconButton
                ariaLabel="Copy profile link"
                onClick={copyUrl}
                disabled={loading}
                variant="ghost">
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </IconButton>
            </div>
          </div>

          {/* Section Title */}
          <div className="pt-1">
            <p className="text-[20px] font-medium leading-6 text-[#050505] dark:text-neutral-100">
              Business Address
            </p>
          </div>

          {/* Address line */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-[#050505] dark:text-neutral-200">
              Address Line
            </Label>
            <Input
              placeholder="Enter Address"
              value={form.addressLine}
              onChange={(e) => handleChange('addressLine', e.target.value)}
              appearance="soft"
              disabled={loading}
            />
            {errors.addressLine && (
              <p className="text-sm text-red-500 dark:text-red-400">
                {errors.addressLine}
              </p>
            )}
          </div>

          {/* Country / State */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Country
              </Label>
              <Select
                value={form.country}
                onValueChange={(v) => handleChange('country', v as CountryName)}
                disabled={loading}>
                <SelectTrigger className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100 [&>svg]:hidden">
                  <SelectValue placeholder="Select Country" />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  side="bottom"
                  align="start"
                  sideOffset={6}
                  className="z-[1001] min-w-[var(--radix-select-trigger-width)] dark:bg-neutral-700 dark:text-neutral-100">
                  {countries.map((c) => (
                    <SelectItem key={c.name} value={c.name}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {errors.country && (
                <p className="text-sm text-red-500 dark:text-red-400">
                  {errors.country}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                State
              </Label>
              <Input
                placeholder="Enter State"
                value={form.state}
                onChange={(e) => handleChange('state', e.target.value)}
                appearance="soft"
                disabled={loading}
              />
              {errors.state && (
                <p className="text-sm text-red-500 dark:text-red-400">
                  {errors.state}
                </p>
              )}
            </div>
          </div>

          {/* City / Zip */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                City
              </Label>
              <Input
                placeholder="Select City"
                value={form.city}
                onChange={(e) => handleChange('city', e.target.value)}
                appearance="soft"
                disabled={loading}
              />
              {errors.city && (
                <p className="text-sm text-red-500 dark:text-red-400">
                  {errors.city}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Zip Code
              </Label>
              <Input
                placeholder="Enter Zip Code"
                value={form.zipCode}
                onChange={(e) => handleChange('zipCode', e.target.value)}
                appearance="soft"
                disabled={loading}
              />
              {errors.zipCode && (
                <p className="text-sm text-red-500 dark:text-red-400">
                  {errors.zipCode}
                </p>
              )}
            </div>
          </div>

          {/* Email / Phone */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Email Address
              </Label>
              <Input
                type="email"
                placeholder="Enter Email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                appearance="soft"
                disabled={loading}
              />
              {errors.email && (
                <p className="text-sm text-red-500 dark:text-red-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Phone Number
              </Label>

              <div className="grid grid-cols-[1fr,2fr] gap-2">
                <Select
                  value={form.phoneCountry}
                  onValueChange={(v) =>
                    handleChange('phoneCountry', v as CountryName)
                  }
                  disabled={loading}>
                  <SelectTrigger className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100 [&>svg]:hidden">
                    <SelectValue placeholder="Select Country" />
                  </SelectTrigger>

                  {/* keep the dropdown inside the dialog and same width as trigger */}
                  <SelectContent
                    position="popper"
                    side="bottom"
                    align="start"
                    sideOffset={6}
                    className="z-[1001] min-w-[var(--radix-select-trigger-width)] dark:bg-neutral-700 dark:text-neutral-100">
                    {countries.map((c) => (
                      <SelectItem key={c.code} value={c.name}>
                        {/* label text becomes the trigger text after selection */}
                        {c.name} {c.dialCode}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder={
                    form.phoneCountry
                      ? `Eg., ${getDialCode(form.phoneCountry)} 9876543210`
                      : 'Eg., 9876543210'
                  }
                  value={form.phoneNumber}
                  onChange={(e) => handleChange('phoneNumber', e.target.value)}
                  appearance="soft"
                  disabled={loading}
                />
              </div>

              {(errors.phoneCountry || errors.phoneNumber) && (
                <p className="text-sm text-red-500 dark:text-red-400">
                  {errors.phoneCountry || errors.phoneNumber}
                </p>
              )}
            </div>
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
              {loading ? 'Updating...' : 'Update'}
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

export default EditContactCardDialog;

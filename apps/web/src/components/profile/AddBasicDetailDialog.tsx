'use client';

import Button from '@shared/ui/Button/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@shared/ui/Dialog/dialog';
import { Input } from '@shared/ui/Input/input';
import { Label } from '@shared/ui/Label/Label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/ui/Select/Select';
import React, { useEffect, useState } from 'react';
import { type BasicDetailData } from './LeftDetailsCard';

import {
  Ethnicity,
  Genders,
  Nationalities,
} from '@shared/ui/constants/global-const';

interface AddBasicDetailDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (data: BasicDetailData) => Promise<void>;
  initialData: BasicDetailData;
  isLoading?: boolean;
}

interface ValidationErrors {
  age_range_from?: string;
  age_range_to?: string;
  dob?: string;
  gender?: string;
  ethnicity?: string;
  nationality?: string;
}

export const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
export const years = Array.from({ length: 100 }, (_, i) =>
  (new Date().getFullYear() - i).toString(),
);

const AddBasicDetailDialog: React.FC<AddBasicDetailDialogProps> = ({
  isOpen,
  onClose,
  onUpdate,
  initialData,
  isLoading = false,
}) => {
  const [dobYear, setDobYear] = useState<string | undefined>();
  const [dobMonth, setDobMonth] = useState<string | undefined>();
  const [dobDate, setDobDate] = useState<string | undefined>();
  const [formData, setFormData] = useState<BasicDetailData>(initialData);
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (isOpen) {
      setFormData(initialData);

      if (initialData.dob) {
        const [year, month, day] = initialData.dob.split('-');
        setDobYear(year);
        setDobMonth(month);
        setDobDate(day);
      } else {
        setDobYear(undefined);
        setDobMonth(undefined);
        setDobDate(undefined);
      }

      setErrors({});
    }
  }, [isOpen, initialData]);

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    if (
      !formData.age_range_from ||
      formData.age_range_from < 13 ||
      formData.age_range_from > 100
    ) {
      newErrors.age_range_from = 'Age must be between 13 and 100';
    }

    if (
      !formData.age_range_to ||
      formData.age_range_to < 13 ||
      formData.age_range_to > 100
    ) {
      newErrors.age_range_to = 'Age must be between 13 and 100';
    }

    if (
      formData.age_range_from &&
      formData.age_range_to &&
      formData.age_range_from >= formData.age_range_to
    ) {
      newErrors.age_range_to = 'Age To must be greater than Age From';
    }

    if (!dobYear || !dobMonth || !dobDate) {
      newErrors.dob = 'Date of Birth is required';
    }

    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }
    if (!formData.ethnicity) {
      newErrors.ethnicity = 'Ethnicity is required';
    }
    if (!formData.nationality) {
      newErrors.nationality = 'Nationality is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    const dob =
      dobYear && dobMonth && dobDate
        ? `${dobYear}-${dobMonth}-${dobDate}`
        : undefined;

    const updated: BasicDetailData = {
      ...formData,
      dob,
    };

    try {
      await onUpdate(updated);
      onClose();
    } catch (error) {
      console.error('Update failed:', error);
    }
  };

  const handleInputChange = (
    field: keyof BasicDetailData,
    value: string | number | undefined,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex max-h-[90vh] max-w-[95vw] flex-col bg-white px-0 py-0 dark:bg-neutral-800 sm:max-w-[500px] md:max-w-[700px] lg:max-w-[900px]">
        <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-800 sm:px-6 sm:py-[18px]">
          <DialogTitle className="text-left text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
            Add Basic Detail
          </DialogTitle>
        </DialogHeader>

        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 dark:scrollbar-track-neutral-700 dark:scrollbar-thumb-neutral-500 sm:gap-4 sm:p-6">
          {/* Age Range */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
            <div className="space-y-2 px-1 sm:px-2">
              <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
                Age Range From *
              </Label>
              <Input
                type="number"
                value={formData.age_range_from ?? ''}
                onChange={(e) =>
                  handleInputChange(
                    'age_range_from',
                    parseInt(e.target.value) || undefined,
                  )
                }
                min="13"
                max="100"
                disabled={isLoading}
                className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100"
              />
              {errors.age_range_from && (
                <p className="text-sm text-red-500">{errors.age_range_from}</p>
              )}
            </div>

            <div className="space-y-2 px-1 sm:px-2">
              <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
                Age Range To *
              </Label>
              <Input
                type="number"
                value={formData.age_range_to ?? ''}
                onChange={(e) =>
                  handleInputChange(
                    'age_range_to',
                    parseInt(e.target.value) || undefined,
                  )
                }
                min="13"
                max="100"
                disabled={isLoading}
                className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100"
              />
              {errors.age_range_to && (
                <p className="text-sm text-red-500">{errors.age_range_to}</p>
              )}
            </div>
          </div>

          {/* DOB */}
          <div className="space-y-2 px-1 sm:px-2">
            <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
              Date of Birth *
            </Label>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <Select
                value={dobMonth ?? ''}
                onValueChange={setDobMonth}
                disabled={isLoading}>
                <SelectTrigger className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                  {months.map((m, idx) => (
                    <SelectItem
                      key={m}
                      value={(idx + 1).toString().padStart(2, '0')}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={dobDate ?? ''}
                onValueChange={setDobDate}
                disabled={isLoading}>
                <SelectTrigger className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100">
                  <SelectValue placeholder="Date" />
                </SelectTrigger>
                <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                  {days.map((d) => (
                    <SelectItem key={d} value={d.padStart(2, '0')}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={dobYear ?? ''}
                onValueChange={setDobYear}
                disabled={isLoading}>
                <SelectTrigger className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                  {years.map((y) => (
                    <SelectItem key={y} value={y}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {errors.dob && <p className="text-sm text-red-500">{errors.dob}</p>}
          </div>

          {/* Gender & Ethnicity */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
            <div className="space-y-2 px-1 sm:px-2">
              <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
                Gender *
              </Label>
              <Select
                value={formData.gender?.toString() ?? ''}
                onValueChange={(val) =>
                  handleInputChange('gender', parseInt(val))
                }
                disabled={isLoading}>
                <SelectTrigger className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                  {Genders.map((g) => (
                    <SelectItem key={g.id} value={g.id.toString()}>
                      {g.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.gender && (
                <p className="text-sm text-red-500">{errors.gender}</p>
              )}
            </div>

            <div className="space-y-2 px-1 sm:px-2">
              <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
                Ethnicity *
              </Label>
              <Select
                value={formData.ethnicity?.toString() ?? ''}
                onValueChange={(val) =>
                  handleInputChange('ethnicity', parseInt(val))
                }
                disabled={isLoading}>
                <SelectTrigger className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100">
                  <SelectValue placeholder="Select ethnicity" />
                </SelectTrigger>
                <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                  {Ethnicity.map((e) => (
                    <SelectItem key={e.id} value={e.id.toString()}>
                      {e.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.ethnicity && (
                <p className="text-sm text-red-500">{errors.ethnicity}</p>
              )}
            </div>
          </div>

          {/* Nationality */}
          <div className="space-y-2 px-1 sm:px-2">
            <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
              Nationality *
            </Label>
            <Select
              value={formData.nationality?.toString() ?? ''}
              onValueChange={(val) =>
                handleInputChange('nationality', parseInt(val))
              }
              disabled={isLoading}>
              <SelectTrigger className="bg-gray-100 dark:bg-neutral-700 dark:text-neutral-100">
                <SelectValue placeholder="Select nationality" />
              </SelectTrigger>
              <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                {Nationalities.map((n) => (
                  <SelectItem key={n.id} value={n.id.toString()}>
                    {n.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.nationality && (
              <p className="text-sm text-red-500">{errors.nationality}</p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 border-t border-[#CED0D4] px-4 py-3 dark:border-neutral-800 sm:px-6 sm:py-[12px]">
          <div className="flex w-full gap-3 sm:w-[60%] md:w-[50%]">
            <Button
              onClick={handleSubmit}
              disabled={isLoading}
              variant="black"
              size="sm"
              className="h-10 flex-1 leading-[36px] sm:h-auto">
              {isLoading ? 'Saving...' : 'Save'}
            </Button>
            <Button
              variant="secondary"
              onClick={onClose}
              disabled={isLoading}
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

export default AddBasicDetailDialog;

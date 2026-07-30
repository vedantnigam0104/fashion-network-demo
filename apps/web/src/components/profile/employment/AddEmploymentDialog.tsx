'use client';

import { Button, Input } from '@shared/ui';
import { EmploymentConstants } from '@shared/ui/constants/global-const';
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
import { ChevronDown } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import ConfirmDialog from '../credits/ConfirmDialog';

interface EmploymentValues {
  professionalTitle?: string;
  companyBusinessBrand?: string;
  employmentCategory?: string;
  location?: string;
  startMonth?: string;
  startYear?: string;
  endMonth?: string;
  endYear?: string;
  currentlyWorking?: boolean;
  roleDescription?: string;
  visibility?: 'private' | 'public';
}

const DEFAULT_INITIAL: EmploymentValues = {
  professionalTitle: '',
  companyBusinessBrand: '',
  employmentCategory: '',
  location: '',
  startMonth: '',
  startYear: '',
  endMonth: '',
  endYear: '',
  currentlyWorking: false,
  roleDescription: '',
  visibility: 'private',
};

const MONTHS = [
  'Select',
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
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = [
  'Select',
  ...Array.from({ length: CURRENT_YEAR - 1979 + 2 }, (_, i) =>
    String(1980 + i),
  ),
];

interface AddEmploymentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: EmploymentValues) => Promise<void> | void;
  onDelete?: () => Promise<void> | void;
  isLoading?: boolean;
  initialValues?: Partial<EmploymentValues>;
  charLimit?: number;
  isEditMode?: boolean;
}

const AddEmploymentDialog: React.FC<AddEmploymentDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  isLoading = false,
  initialValues,
  charLimit = 256,
  isEditMode = false,
}) => {
  const prevIsOpen = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);

  const [values, setValues] = useState<EmploymentValues>({
    ...DEFAULT_INITIAL,
    ...initialValues,
  });
  const [errors, setErrors] = useState<{
    professionalTitle?: string;
    companyBusinessBrand?: string;
    employmentCategory?: string;
    startYear?: string;
    endYear?: string;
  }>({});

  // initialize only when dialog transitions open (guarded)
  useEffect(() => {
    if (!prevIsOpen.current && isOpen) {
      setValues({ ...DEFAULT_INITIAL, ...initialValues });
      if (textareaRef.current) textareaRef.current.style.height = 'auto';
    }
    prevIsOpen.current = isOpen;
  }, [isOpen, initialValues]);

  const handleChange = (field: keyof EmploymentValues, value: any) => {
    setValues((p) => ({ ...p, [field]: value }));
  };

  const autoResizeTextarea = (el?: HTMLTextAreaElement | null) => {
    const ta = el ?? textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${ta.scrollHeight + 2}px`;
  };

  useEffect(() => {
    autoResizeTextarea();
  }, [values.roleDescription]);

  const handleSubmit = async () => {
    if (isLoading) return;

    const newErrors: {
      professionalTitle?: string;
      companyBusinessBrand?: string;
      employmentCategory?: string;
      startYear?: string;
      endYear?: string;
    } = {};

    if (!values.professionalTitle || values.professionalTitle.trim() === '') {
      newErrors.professionalTitle = 'Professional Title is required';
    }
    if (
      !values.companyBusinessBrand ||
      values.companyBusinessBrand.trim() === ''
    ) {
      newErrors.companyBusinessBrand =
        'Company/Business/Brand Name is required';
    }
    if (
      !values.employmentCategory ||
      values.employmentCategory === 'Select' ||
      values.employmentCategory.trim() === ''
    ) {
      newErrors.employmentCategory = 'Employment Category is required';
    }
    if (
      !values.startYear ||
      values.startYear === 'Select' ||
      values.startYear.trim() === ''
    ) {
      newErrors.startYear = 'Start Date year is required';
    }

    // Only validate end date if not currently working
    if (!values.currentlyWorking) {
      if (
        !values.endYear ||
        values.endYear === 'Select' ||
        values.endYear.trim() === ''
      ) {
        newErrors.endYear = 'End Date year is required';
      }
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setErrors({});
    await onSave(values);
    onClose();
  };

  const handleDeleteEmployment = async () => {
    if (isLoading || !onDelete) return;
    await onDelete();
    setIsConfirmDialogOpen(false);
    onClose();
  };

  const remaining = charLimit - (values.roleDescription?.length ?? 0);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex max-h-[90vh] max-w-[95vw] flex-col bg-white px-0 py-0 dark:bg-neutral-800 sm:max-w-[900px] md:max-w-[1100px]">
        <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-700 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
              {isEditMode ? 'Edit Employment' : 'Add Employment'}
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-400 dark:scrollbar-track-neutral-700 dark:scrollbar-thumb-neutral-500 sm:p-6">
          {/* Grid layout:
              mobile: 1 col
              sm: 2 cols
              lg: 4 cols (approximately matching screenshot)
          */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {/* Professional Title & Company Name (side by side) */}
            <div className="space-y-2 px-1 sm:col-span-1 sm:px-2 lg:col-span-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Professional Title *
              </Label>
              <Input
                type="text"
                value={values.professionalTitle ?? ''}
                onChange={(e) =>
                  handleChange('professionalTitle', e.target.value)
                }
                appearance="soft"
                placeholder="eg. Fitness Model"
                disabled={isLoading}
                className="w-full"
              />
              {errors.professionalTitle && (
                <div className="mt-1 text-sm text-red-500">
                  {errors.professionalTitle}
                </div>
              )}
            </div>
            <div className="space-y-2 px-1 sm:col-span-1 sm:px-2 lg:col-span-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Company/Business/Brand Name *
              </Label>
              <Input
                type="text"
                value={values.companyBusinessBrand ?? ''}
                onChange={(e) =>
                  handleChange('companyBusinessBrand', e.target.value)
                }
                appearance="soft"
                placeholder="eg. Calvin Klein"
                disabled={isLoading}
                className="w-full"
              />
              {errors.companyBusinessBrand && (
                <div className="mt-1 text-sm text-red-500">
                  {errors.companyBusinessBrand}
                </div>
              )}
            </div>

            {/* Employment Category & Location (side by side for laptop) */}
            <div className="space-y-2 px-1 sm:col-span-1 sm:px-2 lg:col-span-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Employment Category *
              </Label>
              <Select
                value={values.employmentCategory || 'placeholder'}
                onValueChange={(v) =>
                  handleChange(
                    'employmentCategory',
                    v === 'placeholder' ? '' : v,
                  )
                }
                disabled={isLoading}>
                <SelectTrigger
                  className="h-10 rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                  aria-label="Employment Category">
                  <SelectValue placeholder="Select" />
                  <ChevronDown className="h-4 w-4 text-neutral-500" />
                </SelectTrigger>
                <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                  {EmploymentConstants.employmentCategory.map(
                    (category: string) => (
                      <SelectItem
                        key={category}
                        value={
                          category === 'Select' ? 'placeholder' : category
                        }>
                        {category === 'Select' ? 'Select' : category}
                      </SelectItem>
                    ),
                  )}
                </SelectContent>
              </Select>
              {errors.employmentCategory && (
                <div className="mt-1 text-sm text-red-500">
                  {errors.employmentCategory}
                </div>
              )}
            </div>
            <div className="space-y-2 px-1 sm:col-span-1 sm:px-2 lg:col-span-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Location
              </Label>
              <Input
                type="text"
                value={values.location ?? ''}
                onChange={(e) => handleChange('location', e.target.value)}
                appearance="soft"
                placeholder=""
                disabled={isLoading}
                className="w-full"
              />
            </div>

            {/* Start Date & End Date (side by side for laptop) */}
            <div className="grid grid-cols-1 gap-3 px-1 sm:col-span-2 sm:grid-cols-2 sm:gap-4 sm:px-2 lg:col-span-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                  Start Date *
                </Label>
                <div className="flex gap-2">
                  <Select
                    value={values.startMonth || 'placeholder'}
                    onValueChange={(v) =>
                      handleChange('startMonth', v === 'placeholder' ? '' : v)
                    }
                    disabled={isLoading}>
                    <SelectTrigger
                      className="h-10 rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                      aria-label="Start Month">
                      <SelectValue placeholder="Month" />
                      <ChevronDown className="h-4 w-4 text-neutral-500" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                      {MONTHS.map((month: string) => (
                        <SelectItem
                          key={month}
                          value={month === 'Select' ? 'placeholder' : month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={values.startYear || 'placeholder'}
                    onValueChange={(v) =>
                      handleChange('startYear', v === 'placeholder' ? '' : v)
                    }
                    disabled={isLoading}>
                    <SelectTrigger
                      className="h-10 rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                      aria-label="Start Year">
                      <SelectValue placeholder="Year" />
                      <ChevronDown className="h-4 w-4 text-neutral-500" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                      {YEARS.map((year: string) => (
                        <SelectItem
                          key={year}
                          value={year === 'Select' ? 'placeholder' : year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {errors.startYear && (
                  <div className="mt-1 text-sm text-red-500">
                    {errors.startYear}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                  End Date *
                </Label>
                <div className="flex gap-2">
                  <Select
                    value={values.endMonth || 'placeholder'}
                    onValueChange={(v) =>
                      handleChange('endMonth', v === 'placeholder' ? '' : v)
                    }
                    disabled={isLoading || values.currentlyWorking}>
                    <SelectTrigger
                      className="h-10 rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                      aria-label="End Month">
                      <SelectValue placeholder="Month" />
                      <ChevronDown className="h-4 w-4 text-neutral-500" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                      {MONTHS.map((month: string) => (
                        <SelectItem
                          key={month}
                          value={month === 'Select' ? 'placeholder' : month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={values.endYear || 'placeholder'}
                    onValueChange={(v) =>
                      handleChange('endYear', v === 'placeholder' ? '' : v)
                    }
                    disabled={isLoading || values.currentlyWorking}>
                    <SelectTrigger
                      className="h-10 rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                      aria-label="End Year">
                      <SelectValue placeholder="Year" />
                      <ChevronDown className="h-4 w-4 text-neutral-500" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                      {YEARS.map((year: string) => (
                        <SelectItem
                          key={year}
                          value={year === 'Select' ? 'placeholder' : year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {errors.endYear && (
                  <div className="mt-1 text-sm text-red-500">
                    {errors.endYear}
                  </div>
                )}

                {/* Currently working checkbox (moved directly below End Date) */}
                <div className="mt-2">
                  <label className="inline-flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-200">
                    <input
                      type="checkbox"
                      checked={!!values.currentlyWorking}
                      onChange={(e) => {
                        handleChange('currentlyWorking', e.target.checked);
                        if (e.target.checked) {
                          // Clear end date fields when currently working is checked
                          handleChange('endMonth', '');
                          handleChange('endYear', '');
                        }
                      }}
                      className="h-4 w-4 rounded border-neutral-300 bg-white dark:bg-neutral-700"
                    />
                    Currently working
                  </label>
                </div>
              </div>
            </div>

            {/* Role Description textarea (full width) */}
            <div className="px-1 sm:col-span-2 sm:px-2 lg:col-span-4">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Role Description
              </Label>
              <textarea
                ref={textareaRef}
                value={values.roleDescription ?? ''}
                onChange={(e) => {
                  const v = e.target.value.slice(0, charLimit);
                  handleChange('roleDescription', v);
                }}
                onInput={(e) => autoResizeTextarea(e.currentTarget)}
                placeholder="Add any notes about this employment"
                rows={4}
                className="w-full resize-none overflow-hidden rounded-md bg-gray-100 px-3 py-3 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-0 focus-visible:ring-0 active:outline-none active:ring-0 dark:bg-neutral-700 dark:text-neutral-100"
              />
              <div className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                {remaining} characters left ({charLimit} Limit)
              </div>
            </div>
          </div>
        </div>

        {/* footer */}
        <div className="flex-shrink-0 border-t border-[#CED0D4] px-4 py-3 dark:border-neutral-700 sm:px-6 sm:py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex w-full gap-3 sm:w-auto">
              <Button
                onClick={handleSubmit}
                disabled={isLoading}
                variant="black"
                size="sm"
                className="h-10 min-w-[140px] flex-1 leading-[36px] sm:h-auto sm:flex-none">
                {isLoading ? 'Saving...' : isEditMode ? 'Save' : 'Add'}
              </Button>

              <Button
                variant="secondary"
                onClick={onClose}
                disabled={isLoading}
                size="sm"
                className="h-10 min-w-[110px] flex-1 leading-[36px] sm:h-auto sm:flex-none">
                Cancel
              </Button>
            </div>

            {/* Delete button for edit mode */}
            {isEditMode && onDelete && (
              <div className="mt-2 sm:mt-0">
                <Button
                  variant="outline"
                  onClick={async () => {
                    setIsConfirmDialogOpen(true);
                  }}
                  disabled={isLoading}
                  size="sm"
                  className="h-10 w-full min-w-[110px] border-red-500 leading-[36px] text-red-500 hover:bg-red-50 dark:border-red-400 dark:text-red-400 dark:hover:bg-red-900/20 sm:h-auto sm:w-auto">
                  Delete
                </Button>
              </div>
            )}

            <ConfirmDialog
              isOpen={isConfirmDialogOpen}
              onClose={() => setIsConfirmDialogOpen(false)}
              onConfirm={handleDeleteEmployment}
              title="Are you sure?"
              description="You will not be able to recover this data?"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddEmploymentDialog;

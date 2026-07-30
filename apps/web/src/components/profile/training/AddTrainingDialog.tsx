'use client';

import { Button, Input } from '@shared/ui';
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

interface TrainingValues {
  schoolUniversityInstitute?: string;
  course?: string;
  location?: string;
  startMonth?: string;
  startYear?: string;
  endMonth?: string;
  endYear?: string;
  currentlyPursuing?: boolean;
  trainerInstructor?: string;
  visibility?: 'private' | 'public';
}

const DEFAULT_INITIAL: TrainingValues = {
  schoolUniversityInstitute: '',
  course: '',
  location: '',
  startMonth: '',
  startYear: '',
  endMonth: '',
  endYear: '',
  currentlyPursuing: false,
  trainerInstructor: '',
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

interface AddTrainingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: TrainingValues) => Promise<void> | void;
  onDelete?: () => Promise<void> | void;
  isLoading?: boolean;
  initialValues?: Partial<TrainingValues>;
  isEditMode?: boolean;
}

const AddTrainingDialog: React.FC<AddTrainingDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  isLoading = false,
  initialValues,
  isEditMode = false,
}) => {
  const prevIsOpen = useRef(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);

  const [values, setValues] = useState<TrainingValues>({
    ...DEFAULT_INITIAL,
    ...initialValues,
  });
  const [errors, setErrors] = useState<{
    schoolUniversityInstitute?: string;
    course?: string;
    startYear?: string;
    endYear?: string;
  }>({});

  // initialize only when dialog transitions open (guarded)
  useEffect(() => {
    if (!prevIsOpen.current && isOpen) {
      setValues({ ...DEFAULT_INITIAL, ...initialValues });
    }
    prevIsOpen.current = isOpen;
  }, [isOpen, initialValues]);

  const handleChange = (field: keyof TrainingValues, value: any) => {
    setValues((p) => ({ ...p, [field]: value }));
  };

  const handleSubmit = async () => {
    if (isLoading) return;

    const newErrors: {
      schoolUniversityInstitute?: string;
      course?: string;
      startYear?: string;
      endYear?: string;
    } = {};

    if (
      !values.schoolUniversityInstitute ||
      values.schoolUniversityInstitute.trim() === ''
    ) {
      newErrors.schoolUniversityInstitute =
        'School/University/Institute is required';
    }
    if (!values.course || values.course.trim() === '') {
      newErrors.course = 'Course Name is required';
    }
    if (
      !values.startYear ||
      values.startYear === 'Select' ||
      values.startYear.trim() === ''
    ) {
      newErrors.startYear = 'Start Date year is required';
    }

    // Only validate end date if not currently pursuing
    if (!values.currentlyPursuing) {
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

  const handleDeleteTraining = async () => {
    if (isLoading || !onDelete) return;
    await onDelete();
    setIsConfirmDialogOpen(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex max-h-[90vh] max-w-[95vw] flex-col bg-white px-0 py-0 dark:bg-neutral-800 sm:max-w-[900px] md:max-w-[1100px]">
        <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-700 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
              {isEditMode
                ? 'Edit Training & Courses'
                : 'Add Training & Courses'}
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-400 dark:scrollbar-track-neutral-700 dark:scrollbar-thumb-neutral-500 sm:p-6">
          {/* Grid layout:
              mobile: 1 col
              sm: 2 cols
              lg: 2 cols (simpler layout for training dialog)
          */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {/* School/University/Institute (full width) */}
            <div className="space-y-2 px-1 sm:col-span-2 sm:px-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                School/University/Institute *
              </Label>
              <Input
                type="text"
                value={values.schoolUniversityInstitute ?? ''}
                onChange={(e) =>
                  handleChange('schoolUniversityInstitute', e.target.value)
                }
                appearance="soft"
                placeholder="eg. Boston University"
                disabled={isLoading}
                className="w-full"
              />
              {errors.schoolUniversityInstitute && (
                <div className="mt-1 text-sm text-red-500">
                  {errors.schoolUniversityInstitute}
                </div>
              )}
            </div>

            {/* Course Name (full width) */}
            <div className="space-y-2 px-1 sm:col-span-2 sm:px-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Course Name *
              </Label>
              <Input
                type="text"
                value={values.course ?? ''}
                onChange={(e) => handleChange('course', e.target.value)}
                appearance="soft"
                placeholder="eg. Diploma in Stitching and Tailoring"
                disabled={isLoading}
                className="w-full"
              />
              {errors.course && (
                <div className="mt-1 text-sm text-red-500">{errors.course}</div>
              )}
            </div>

            {/* Location (full width) */}
            <div className="space-y-2 px-1 sm:col-span-2 sm:px-2">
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

            {/* Start Date & End Date (side by side) */}
            <div className="space-y-2 px-1 sm:px-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Start Date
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

            <div className="space-y-2 px-1 sm:px-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                End Date
              </Label>
              <div className="flex gap-2">
                <Select
                  value={values.endMonth || 'placeholder'}
                  onValueChange={(v) =>
                    handleChange('endMonth', v === 'placeholder' ? '' : v)
                  }
                  disabled={isLoading || values.currentlyPursuing}>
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
                  disabled={isLoading || values.currentlyPursuing}>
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

              {/* Currently pursuing checkbox (moved directly below End Date) */}
              <div className="mt-2">
                <label className="inline-flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-200">
                  <input
                    type="checkbox"
                    checked={!!values.currentlyPursuing}
                    onChange={(e) => {
                      handleChange('currentlyPursuing', e.target.checked);
                      if (e.target.checked) {
                        // Clear end date fields when currently pursuing is checked
                        handleChange('endMonth', '');
                        handleChange('endYear', '');
                      }
                    }}
                    className="h-4 w-4 rounded border-neutral-300 bg-white dark:bg-neutral-700"
                  />
                  Currently pursuing
                </label>
              </div>
            </div>

            {/* Trainer/Instructor Name (full width) */}
            <div className="space-y-2 px-1 sm:col-span-2 sm:px-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Trainer/Instructor Name
              </Label>
              <Input
                type="text"
                value={values.trainerInstructor ?? ''}
                onChange={(e) =>
                  handleChange('trainerInstructor', e.target.value)
                }
                appearance="soft"
                placeholder=""
                disabled={isLoading}
                className="w-full"
              />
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
              onConfirm={handleDeleteTraining}
              title="Are you sure?"
              description="You will not be able to recover this data?"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddTrainingDialog;

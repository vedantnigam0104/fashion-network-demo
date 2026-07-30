// packages/ui/AddExhibitionDialog/AddExhibitionDialog.tsx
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

interface ExhibitionValues {
  title?: string;
  endMonth?: string;
  endDay?: string;
  endYear?: string;
  location?: string;
  // For API compatibility
  endDate?: { day?: string; month?: string; year?: string };
}

const DEFAULT_INITIAL: ExhibitionValues = {
  title: '',
  endMonth: '',
  endDay: '',
  endYear: '',
  location: '',
};

const MONTHS = [
  'MM',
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

const DAYS = ['DD', ...Array.from({ length: 31 }, (_, i) => `${i + 1}`)];

const currentYear = new Date().getFullYear();
const YEARS = [
  'YYYY',
  ...Array.from({ length: 51 }, (_, i) => `${currentYear - i}`),
];

interface AddExhibitionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: ExhibitionValues) => Promise<void> | void;
  onDelete?: () => Promise<void> | void;
  initialValues?: Partial<ExhibitionValues>;
  isLoading?: boolean;
  isEditMode?: boolean;
}

const AddExhibitionDialog: React.FC<AddExhibitionDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  initialValues,
  isLoading = false,
  isEditMode = false,
}) => {
  const [values, setValues] = useState<ExhibitionValues>(DEFAULT_INITIAL);
  const [errors, setErrors] = useState<Partial<ExhibitionValues>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialValues && initialValues.endDate) {
        // Transform API format to form format
        setValues({
          title: initialValues.title || '',
          endMonth: initialValues.endDate.month || '',
          endDay: initialValues.endDate.day || '',
          endYear: initialValues.endDate.year || '',
          location: initialValues.location || '',
        });
      } else {
        setValues({
          ...DEFAULT_INITIAL,
          ...initialValues,
        });
      }
      setErrors({});
      setIsSubmitting(false);
    }
  }, [isOpen, initialValues]);

  useEffect(() => {
    if (isOpen && titleRef.current) {
      setTimeout(() => titleRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleChange = (field: keyof ExhibitionValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<ExhibitionValues> = {};
    if (!values.title?.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!values.endMonth || values.endMonth === 'MM') {
      newErrors.endMonth = 'End month is required';
    }
    if (!values.endDay || values.endDay === 'DD') {
      newErrors.endDay = 'End day is required';
    }
    if (!values.endYear || values.endYear === 'YYYY') {
      newErrors.endYear = 'End year is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      await onSave(values);
      onClose();
    } catch (error) {
      console.error('Error saving exhibition:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = () => {
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (onDelete) {
      setIsSubmitting(true);
      try {
        await onDelete();
        setIsDeleteDialogOpen(false);
        onClose();
      } catch (error) {
        console.error('Error deleting exhibition:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="flex max-h-[90vh] max-w-[95vw] flex-col bg-white px-0 py-0 dark:bg-neutral-800 sm:max-w-[700px]">
          <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-700 sm:px-6 sm:py-4">
            <DialogTitle className="text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
              {isEditMode ? 'Edit Exhibition' : 'Add Exhibition'}
            </DialogTitle>
          </DialogHeader>

          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-400 dark:scrollbar-track-neutral-700 dark:scrollbar-thumb-neutral-500 sm:p-6">
            <div className="space-y-5">
              {/* Title */}
              <div className="space-y-2">
                <Label
                  htmlFor="title"
                  className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  ref={titleRef}
                  id="title"
                  placeholder="eg. Fashion Hubshow"
                  value={values.title || ''}
                  onChange={(e) => handleChange('title', e.target.value)}
                  appearance="soft"
                  className={`w-full ${errors.title ? 'ring-1 ring-red-500' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.title && (
                  <p className="text-sm text-red-500">{errors.title}</p>
                )}
              </div>

              {/* End Date & Location */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* End Date */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    End date <span className="text-red-500">*</span>
                  </Label>
                  <div className="flex gap-3">
                    {/* Month */}
                    <Select
                      value={values.endMonth || 'MM'}
                      onValueChange={(v) => handleChange('endMonth', v)}
                      disabled={isSubmitting}>
                      <SelectTrigger
                        className={`flex h-10 w-24 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${errors.endMonth ? 'ring-1 ring-red-500' : ''}`}>
                        <SelectValue placeholder="MM" />
                        <ChevronDown className="h-4 w-4 opacity-50" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-neutral-700">
                        {MONTHS.map((month) => (
                          <SelectItem key={month} value={month}>
                            {month}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {/* Day */}
                    <Select
                      value={values.endDay || 'DD'}
                      onValueChange={(v) => handleChange('endDay', v)}
                      disabled={isSubmitting}>
                      <SelectTrigger
                        className={`flex h-10 w-20 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${errors.endDay ? 'ring-1 ring-red-500' : ''}`}>
                        <SelectValue placeholder="DD" />
                        <ChevronDown className="h-4 w-4 opacity-50" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-neutral-700">
                        {DAYS.map((day) => (
                          <SelectItem key={day} value={day}>
                            {day}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {/* Year */}
                    <Select
                      value={values.endYear || 'YYYY'}
                      onValueChange={(v) => handleChange('endYear', v)}
                      disabled={isSubmitting}>
                      <SelectTrigger
                        className={`flex h-10 w-24 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${errors.endYear ? 'ring-1 ring-red-500' : ''}`}>
                        <SelectValue placeholder="YYYY" />
                        <ChevronDown className="h-4 w-4 opacity-50" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-neutral-700">
                        {YEARS.map((year) => (
                          <SelectItem key={year} value={year}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {(errors.endMonth || errors.endDay || errors.endYear) && (
                    <p className="text-sm text-red-500">End date is required</p>
                  )}
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label
                    htmlFor="location"
                    className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    Location
                  </Label>
                  <Input
                    id="location"
                    placeholder="Enter location"
                    value={values.location || ''}
                    onChange={(e) => handleChange('location', e.target.value)}
                    appearance="soft"
                    className="w-full"
                    disabled={isSubmitting}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex-shrink-0 border-t border-[#CED0D4] px-4 py-3 dark:border-neutral-700 sm:px-6 sm:py-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex w-full gap-3 sm:w-auto">
                <Button
                  onClick={handleSave}
                  disabled={isSubmitting || isLoading}
                  variant="black"
                  size="sm"
                  className="h-10 min-w-[140px] flex-1 leading-[36px] sm:h-auto sm:flex-none">
                  {isSubmitting || isLoading
                    ? 'Saving...'
                    : isEditMode
                      ? 'Update Exhibition'
                      : 'Save'}
                </Button>

                <Button
                  variant="secondary"
                  onClick={onClose}
                  disabled={isSubmitting}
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
                    onClick={handleDelete}
                    disabled={isSubmitting}
                    size="sm"
                    className="h-10 w-full min-w-[110px] border-red-500 leading-[36px] text-red-500 hover:bg-red-50 dark:border-red-400 dark:text-red-400 dark:hover:bg-red-900/20 sm:h-auto sm:w-auto">
                    Delete
                  </Button>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Exhibition"
        description="Are you sure you want to delete this exhibition? This action cannot be undone."
        confirmText="Delete"
        isLoading={isSubmitting}
      />
    </>
  );
};

export default AddExhibitionDialog;

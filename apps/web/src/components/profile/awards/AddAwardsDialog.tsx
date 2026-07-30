// packages/ui/AddAwardsDialog/AddAwardsDialog.tsx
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

interface AwardsValues {
  titleCategory?: string;
  awardIssuer?: string;
  associatedWorkCredit?: string;
  result?: string;
  issueMonth?: string;
  issueYear?: string;
  visibility?: 'private' | 'public';
}

const DEFAULT_INITIAL: AwardsValues = {
  titleCategory: '',
  awardIssuer: '',
  associatedWorkCredit: '',
  result: '',
  issueMonth: '',
  issueYear: '',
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

const RESULT_OPTIONS = ['Select', 'Nominated', 'Winner', 'Runner up'];

const ASSOCIATED_WORK_CREDIT_OPTIONS = [
  'Select',
  'Personal Work',
  'Professional Work',
  'Collaborative Work',
  'Independent Project',
];

const currentYear = new Date().getFullYear();
const YEARS = [
  'Select',
  ...Array.from({ length: 51 }, (_, i) => (currentYear - i).toString()),
];

interface AddAwardsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: AwardsValues) => Promise<void> | void;
  onDelete?: () => Promise<void> | void;
  isLoading?: boolean;
  initialValues?: Partial<AwardsValues>;
  isEditMode?: boolean;
}

const AddAwardsDialog: React.FC<AddAwardsDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  isLoading = false,
  initialValues,
  isEditMode = false,
}) => {
  const [values, setValues] = useState<AwardsValues>(DEFAULT_INITIAL);
  const [errors, setErrors] = useState<Partial<AwardsValues>>({});
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const titleCategoryRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setValues({
        ...DEFAULT_INITIAL,
        ...initialValues,
      });
      setErrors({});
      setIsSubmitting(false);
    }
  }, [isOpen, initialValues]);

  useEffect(() => {
    if (isOpen && titleCategoryRef.current) {
      setTimeout(() => titleCategoryRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleInputChange = (field: keyof AwardsValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<AwardsValues> = {};
    if (!values.titleCategory?.trim()) {
      newErrors.titleCategory = 'Title Category is required';
    }
    if (!values.awardIssuer?.trim()) {
      newErrors.awardIssuer = 'Award Issuer is required';
    }
    if (!values.result || values.result === 'Select') {
      newErrors.result = 'Result is required';
    }
    if (!values.issueMonth || values.issueMonth === 'Select') {
      newErrors.issueMonth = 'Issue month is required';
    }
    if (!values.issueYear || values.issueYear === 'Select') {
      newErrors.issueYear = 'Issue year is required';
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
      console.error('Error saving award:', error);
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
        console.error('Error deleting award:', error);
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
        {/* Wider dialog to match screenshot, dark background support */}
        <DialogContent className="max-w-[90vw] overflow-hidden bg-white p-0 dark:bg-neutral-900 sm:max-w-[700px]">
          <DialogHeader className="border-b border-neutral-200 p-6 dark:border-neutral-700">
            <DialogTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              {isEditMode
                ? 'Edit Award & Nomination'
                : 'Add Awards & Nominations'}
            </DialogTitle>
          </DialogHeader>

          <div className="max-h-[70vh] overflow-y-auto p-6">
            <div className="space-y-4">
              {/* Title Category */}
              <div className="space-y-2">
                <Label
                  htmlFor="titleCategory"
                  className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Title Category <span className="text-red-500">*</span>
                </Label>
                <Input
                  ref={titleCategoryRef}
                  id="titleCategory"
                  placeholder="eg. Best Model"
                  value={values.titleCategory || ''}
                  onChange={(e) =>
                    handleInputChange('titleCategory', e.target.value)
                  }
                  appearance="soft"
                  className={`w-full ${errors.titleCategory ? 'ring-1 ring-red-500' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.titleCategory && (
                  <p className="text-sm text-red-500">{errors.titleCategory}</p>
                )}
              </div>

              {/* Award Issuer */}
              <div className="space-y-2">
                <Label
                  htmlFor="awardIssuer"
                  className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Award Issuer <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="awardIssuer"
                  placeholder="eg. Fashion Institute of Technology"
                  value={values.awardIssuer || ''}
                  onChange={(e) =>
                    handleInputChange('awardIssuer', e.target.value)
                  }
                  appearance="soft"
                  className={`w-full ${errors.awardIssuer ? 'ring-1 ring-red-500' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.awardIssuer && (
                  <p className="text-sm text-red-500">{errors.awardIssuer}</p>
                )}
              </div>

              {/* Associated Work Credit */}
              <div className="space-y-2">
                <Label
                  htmlFor="associatedWorkCredit"
                  className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Associated Work Credit
                </Label>
                <Select
                  value={values.associatedWorkCredit || 'Select'}
                  onValueChange={(value) =>
                    handleInputChange(
                      'associatedWorkCredit',
                      value === 'Select' ? '' : value,
                    )
                  }
                  disabled={isSubmitting}>
                  <SelectTrigger
                    className={`flex h-10 w-full items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${
                      errors.associatedWorkCredit ? 'ring-1 ring-red-500' : ''
                    }`}>
                    <SelectValue placeholder="Select" />
                    <ChevronDown className="h-4 w-4 opacity-50" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-neutral-700">
                    {ASSOCIATED_WORK_CREDIT_OPTIONS.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.associatedWorkCredit && (
                  <p className="text-sm text-red-500">
                    {errors.associatedWorkCredit}
                  </p>
                )}
              </div>

              {/* Result and Issue date - arranged to match screenshot */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Result */}
                <div className="space-y-2">
                  <Label
                    htmlFor="result"
                    className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    Result <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={values.result || 'Select'}
                    onValueChange={(value) =>
                      handleInputChange(
                        'result',
                        value === 'Select' ? '' : value,
                      )
                    }
                    disabled={isSubmitting}>
                    <SelectTrigger
                      className={`flex h-10 w-full items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${
                        errors.result ? 'ring-1 ring-red-500' : ''
                      }`}>
                      <SelectValue placeholder="Select" />
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-neutral-700">
                      {RESULT_OPTIONS.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.result && (
                    <p className="text-sm text-red-500">{errors.result}</p>
                  )}
                </div>

                {/* Issue Date: month + year compact */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    Issue date <span className="text-red-500">*</span>
                  </Label>

                  <div className="flex gap-3">
                    <div className="flex-1">
                      <Select
                        value={values.issueMonth || 'Select'}
                        onValueChange={(value) =>
                          handleInputChange(
                            'issueMonth',
                            value === 'Select' ? '' : value,
                          )
                        }
                        disabled={isSubmitting}>
                        <SelectTrigger
                          className={`flex h-10 w-full items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${
                            errors.issueMonth ? 'ring-1 ring-red-500' : ''
                          }`}>
                          <SelectValue placeholder="Month" />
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
                      {errors.issueMonth && (
                        <p className="text-sm text-red-500">
                          {errors.issueMonth}
                        </p>
                      )}
                    </div>

                    <div className="w-32">
                      <Select
                        value={values.issueYear || 'Select'}
                        onValueChange={(value) =>
                          handleInputChange(
                            'issueYear',
                            value === 'Select' ? '' : value,
                          )
                        }
                        disabled={isSubmitting}>
                        <SelectTrigger
                          className={`flex h-10 w-full items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${
                            errors.issueYear ? 'ring-1 ring-red-500' : ''
                          }`}>
                          <SelectValue placeholder="Year" />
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
                      {errors.issueYear && (
                        <p className="text-sm text-red-500">
                          {errors.issueYear}
                        </p>
                      )}
                    </div>
                  </div>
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
                      ? 'Update Award'
                      : 'Save'}
                </Button>

                <Button
                  variant="secondary"
                  onClick={handleClose}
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
        title="Delete Award & Nomination"
        description="Are you sure you want to delete this award & nomination? This action cannot be undone."
        confirmText="Delete"
        isLoading={isSubmitting}
      />
    </>
  );
};

export default AddAwardsDialog;

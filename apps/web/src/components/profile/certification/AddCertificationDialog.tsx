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

interface CertificationValues {
  certificate?: string;
  providerOrganization?: string;
  issueMonth?: string;
  issueYear?: string;
  expirationMonth?: string;
  expirationYear?: string;
  neverExpire?: boolean;
  certificateID?: string;
  url?: string;
  visibility?: 'private' | 'public';
}

const DEFAULT_INITIAL: CertificationValues = {
  certificate: '',
  providerOrganization: '',
  issueMonth: '',
  issueYear: '',
  expirationMonth: '',
  expirationYear: '',
  neverExpire: false,
  certificateID: '',
  url: '',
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

interface AddCertificationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: CertificationValues) => Promise<void> | void;
  onDelete?: () => Promise<void> | void;
  isLoading?: boolean;
  initialValues?: Partial<CertificationValues>;
  isEditMode?: boolean;
}

const AddCertificationDialog: React.FC<AddCertificationDialogProps> = ({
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

  const [values, setValues] = useState<CertificationValues>({
    ...DEFAULT_INITIAL,
    ...initialValues,
  });
  const [errors, setErrors] = useState<{
    certificate?: string;
    providerOrganization?: string;
    issueYear?: string;
    expirationYear?: string;
  }>({});

  // initialize only when dialog transitions open (guarded)
  useEffect(() => {
    if (!prevIsOpen.current && isOpen) {
      setValues({ ...DEFAULT_INITIAL, ...initialValues });
    }
    prevIsOpen.current = isOpen;
  }, [isOpen, initialValues]);

  const handleChange = (field: keyof CertificationValues, value: any) => {
    setValues((p) => ({ ...p, [field]: value }));
  };

  const handleSubmit = async () => {
    if (isLoading) return;

    const newErrors: {
      certificate?: string;
      providerOrganization?: string;
      issueYear?: string;
      expirationYear?: string;
    } = {};

    if (!values.certificate || values.certificate.trim() === '') {
      newErrors.certificate = 'Certificate Name is required';
    }
    if (
      !values.providerOrganization ||
      values.providerOrganization.trim() === ''
    ) {
      newErrors.providerOrganization = 'Provider Organization is required';
    }
    if (
      !values.issueYear ||
      values.issueYear === 'Select' ||
      values.issueYear.trim() === ''
    ) {
      newErrors.issueYear = 'Issue Date year is required';
    }

    // Only validate expiration date if not never expire
    if (!values.neverExpire) {
      if (
        !values.expirationYear ||
        values.expirationYear === 'Select' ||
        values.expirationYear.trim() === ''
      ) {
        newErrors.expirationYear = 'Expiration Date year is required';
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

  const handleDeleteCertification = async () => {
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
              {isEditMode ? 'Edit Certification' : 'Add Certification'}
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
            {/* Certificate Name & Provider Organization (side by side) */}
            <div className="space-y-2 px-1 sm:col-span-1 sm:px-2 lg:col-span-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Certificate Name *
              </Label>
              <Input
                type="text"
                value={values.certificate ?? ''}
                onChange={(e) => handleChange('certificate', e.target.value)}
                appearance="soft"
                placeholder="eg. FIT Certified Fashion Authority"
                disabled={isLoading}
                className="w-full"
              />
              {errors.certificate && (
                <div className="mt-1 text-sm text-red-500">
                  {errors.certificate}
                </div>
              )}
            </div>
            <div className="space-y-2 px-1 sm:col-span-1 sm:px-2 lg:col-span-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Provider Organization *
              </Label>
              <Input
                type="text"
                value={values.providerOrganization ?? ''}
                onChange={(e) =>
                  handleChange('providerOrganization', e.target.value)
                }
                appearance="soft"
                placeholder="eg. Fashion Institute of Technology"
                disabled={isLoading}
                className="w-full"
              />
              {errors.providerOrganization && (
                <div className="mt-1 text-sm text-red-500">
                  {errors.providerOrganization}
                </div>
              )}
            </div>

            {/* Issue Date & Expiration Date (side by side for laptop) */}
            <div className="grid grid-cols-1 gap-3 px-1 sm:col-span-2 sm:grid-cols-2 sm:gap-4 sm:px-2 lg:col-span-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                  Issue Date *
                </Label>
                <div className="flex gap-2">
                  <Select
                    value={values.issueMonth || 'placeholder'}
                    onValueChange={(v) =>
                      handleChange('issueMonth', v === 'placeholder' ? '' : v)
                    }
                    disabled={isLoading}>
                    <SelectTrigger
                      className="h-10 rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                      aria-label="Issue Month">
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
                    value={values.issueYear || 'placeholder'}
                    onValueChange={(v) =>
                      handleChange('issueYear', v === 'placeholder' ? '' : v)
                    }
                    disabled={isLoading}>
                    <SelectTrigger
                      className="h-10 rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                      aria-label="Issue Year">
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
                {errors.issueYear && (
                  <div className="mt-1 text-sm text-red-500">
                    {errors.issueYear}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                  Expiration Date
                </Label>
                <div className="flex gap-2">
                  <Select
                    value={values.expirationMonth || 'placeholder'}
                    onValueChange={(v) =>
                      handleChange(
                        'expirationMonth',
                        v === 'placeholder' ? '' : v,
                      )
                    }
                    disabled={isLoading || values.neverExpire}>
                    <SelectTrigger
                      className="h-10 rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                      aria-label="Expiration Month">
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
                    value={values.expirationYear || 'placeholder'}
                    onValueChange={(v) =>
                      handleChange(
                        'expirationYear',
                        v === 'placeholder' ? '' : v,
                      )
                    }
                    disabled={isLoading || values.neverExpire}>
                    <SelectTrigger
                      className="h-10 rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                      aria-label="Expiration Year">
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
                {errors.expirationYear && (
                  <div className="mt-1 text-sm text-red-500">
                    {errors.expirationYear}
                  </div>
                )}

                {/* Never Expire checkbox (moved directly below Expiration Date) */}
                <div className="mt-2">
                  <label className="inline-flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-200">
                    <input
                      type="checkbox"
                      checked={!!values.neverExpire}
                      onChange={(e) => {
                        handleChange('neverExpire', e.target.checked);
                        if (e.target.checked) {
                          // Clear expiration date fields when never expire is checked
                          handleChange('expirationMonth', '');
                          handleChange('expirationYear', '');
                        }
                      }}
                      className="h-4 w-4 rounded border-neutral-300 bg-white dark:bg-neutral-700"
                    />
                    Never Expire
                  </label>
                </div>
              </div>
            </div>

            {/* Certificate ID & Add Url (side by side for laptop) */}
            <div className="space-y-2 px-1 sm:col-span-1 sm:px-2 lg:col-span-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Certificate ID
              </Label>
              <Input
                type="text"
                value={values.certificateID ?? ''}
                onChange={(e) => handleChange('certificateID', e.target.value)}
                appearance="soft"
                placeholder=""
                disabled={isLoading}
                className="w-full"
              />
            </div>
            <div className="space-y-2 px-1 sm:col-span-1 sm:px-2 lg:col-span-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Add Url
              </Label>
              <Input
                type="url"
                value={values.url ?? ''}
                onChange={(e) => handleChange('url', e.target.value)}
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
              onConfirm={handleDeleteCertification}
              title="Are you sure?"
              description="You will not be able to recover this data?"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddCertificationDialog;

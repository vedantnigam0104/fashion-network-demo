// packages/ui/AddCopyrightPatentDialog/AddCopyrightPatentDialog.tsx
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

interface CopyrightPatentValues {
  regOffice?: string;
  appId?: string;
  issueMonth?: string;
  issueDay?: string;
  issueYear?: string;
  filingMonth?: string;
  filingDay?: string;
  filingYear?: string;
  pending?: boolean;
  coOwner?: {
    addCredit?: string[];
  };
}

const DEFAULT_INITIAL: CopyrightPatentValues = {
  regOffice: '',
  appId: '',
  issueMonth: 'MM',
  issueDay: 'DD',
  issueYear: 'YYYY',
  filingMonth: 'MM',
  filingDay: 'DD',
  filingYear: 'YYYY',
  pending: false,
  coOwner: {
    addCredit: [],
  },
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

interface AddCopyrightPatentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: CopyrightPatentValues) => Promise<void> | void;
  onDelete?: () => Promise<void> | void;
  initialValues?: Partial<CopyrightPatentValues>;
  isLoading?: boolean;
  isEditMode?: boolean;
}

const AddCopyrightPatentDialog: React.FC<AddCopyrightPatentDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  initialValues = {},
  isLoading = false,
  isEditMode = false,
}) => {
  const [values, setValues] = useState<CopyrightPatentValues>({
    ...DEFAULT_INITIAL,
    ...initialValues,
  });
  const [errors, setErrors] = useState<Partial<CopyrightPatentValues>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const registrationRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setValues((v) => ({ ...DEFAULT_INITIAL, ...initialValues }));
      setErrors({});
      setIsSubmitting(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialValues]);

  useEffect(() => {
    if (isOpen && registrationRef.current) {
      setTimeout(() => registrationRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleChange = (k: keyof CopyrightPatentValues, v: any) => {
    setValues((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<CopyrightPatentValues> = {};

    if (!values.regOffice?.trim()) {
      newErrors.regOffice = 'Registration Office is required';
    }

    // If not pending, issue date is required
    if (!values.pending) {
      if (!values.issueMonth || values.issueMonth === 'MM') {
        newErrors.issueMonth = 'Issue month is required';
      }
      if (!values.issueDay || values.issueDay === 'DD') {
        newErrors.issueDay = 'Issue day is required';
      }
      if (!values.issueYear || values.issueYear === 'YYYY') {
        newErrors.issueYear = 'Issue year is required';
      }
      if (!values.filingMonth || values.filingMonth === 'MM') {
        newErrors.filingMonth = 'Filing month is required';
      }
      if (!values.filingDay || values.filingDay === 'DD') {
        newErrors.filingDay = 'Filing day is required';
      }
      if (!values.filingYear || values.filingYear === 'YYYY') {
        newErrors.filingYear = 'Filing year is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await onSave(values);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = () => {
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!onDelete) return;
    setIsSubmitting(true);
    try {
      await onDelete();
      setIsDeleteDialogOpen(false);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) onClose();
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="max-w-[90vw] overflow-hidden bg-white p-0 dark:bg-neutral-900 sm:max-w-[760px]">
          <DialogHeader className="border-b border-neutral-200 p-6 dark:border-neutral-700">
            <DialogTitle className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              {isEditMode
                ? 'Edit Copyright & Patent'
                : 'Add Copyright & Patent'}
            </DialogTitle>
          </DialogHeader>

          <div className="max-h-[70vh] overflow-y-auto p-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Registration Office */}
              <div className="space-y-2">
                <Label
                  htmlFor="regOffice"
                  className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Registration Office <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="regOffice"
                  ref={registrationRef}
                  placeholder=""
                  value={values.regOffice || ''}
                  onChange={(e) => handleChange('regOffice', e.target.value)}
                  appearance="soft"
                  className={`w-full ${errors.regOffice ? 'ring-1 ring-red-500' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.regOffice && (
                  <p className="text-sm text-red-500">{errors.regOffice}</p>
                )}
              </div>

              {/* Application ID */}
              <div className="space-y-2">
                <Label
                  htmlFor="appId"
                  className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Application ID
                </Label>
                <Input
                  id="appId"
                  placeholder=""
                  value={values.appId || ''}
                  onChange={(e) => handleChange('appId', e.target.value)}
                  appearance="soft"
                  className="w-full"
                  disabled={isSubmitting}
                />
              </div>

              {/* Issue Date */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Issue Date <span className="text-red-500">*</span>
                </Label>
                <div className="flex gap-3">
                  <Select
                    value={values.issueMonth || 'MM'}
                    onValueChange={(v) => handleChange('issueMonth', v)}
                    disabled={isSubmitting}>
                    <SelectTrigger
                      className={`flex h-10 w-36 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${errors.issueMonth ? 'ring-1 ring-red-500' : ''}`}>
                      <SelectValue placeholder="MM" />
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-neutral-700">
                      {MONTHS.map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select
                    value={values.issueDay || 'DD'}
                    onValueChange={(v) => handleChange('issueDay', v)}
                    disabled={isSubmitting}>
                    <SelectTrigger
                      className={`flex h-10 w-28 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${errors.issueDay ? 'ring-1 ring-red-500' : ''}`}>
                      <SelectValue placeholder="DD" />
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-neutral-700">
                      {DAYS.map((d) => (
                        <SelectItem key={d} value={d}>
                          {d}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select
                    value={values.issueYear || 'YYYY'}
                    onValueChange={(v) => handleChange('issueYear', v)}
                    disabled={isSubmitting}>
                    <SelectTrigger
                      className={`flex h-10 w-36 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${errors.issueYear ? 'ring-1 ring-red-500' : ''}`}>
                      <SelectValue placeholder="YYYY" />
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-neutral-700">
                      {YEARS.map((y) => (
                        <SelectItem key={y} value={y}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {!values.pending &&
                  (errors.issueMonth ||
                    errors.issueDay ||
                    errors.issueYear) && (
                    <p className="text-sm text-red-500">
                      Issue date is required
                    </p>
                  )}
              </div>

              {/* Filing Date */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Filing Date <span className="text-red-500">*</span>
                </Label>
                <div className="flex gap-3">
                  <Select
                    value={values.filingMonth || 'MM'}
                    onValueChange={(v) => handleChange('filingMonth', v)}
                    disabled={isSubmitting}>
                    <SelectTrigger
                      className={`flex h-10 w-36 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${errors.filingMonth ? 'ring-1 ring-red-500' : ''}`}>
                      <SelectValue placeholder="MM" />
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-neutral-700">
                      {MONTHS.map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select
                    value={values.filingDay || 'DD'}
                    onValueChange={(v) => handleChange('filingDay', v)}
                    disabled={isSubmitting}>
                    <SelectTrigger
                      className={`flex h-10 w-28 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${errors.filingDay ? 'ring-1 ring-red-500' : ''}`}>
                      <SelectValue placeholder="DD" />
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-neutral-700">
                      {DAYS.map((d) => (
                        <SelectItem key={d} value={d}>
                          {d}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select
                    value={values.filingYear || 'YYYY'}
                    onValueChange={(v) => handleChange('filingYear', v)}
                    disabled={isSubmitting}>
                    <SelectTrigger
                      className={`flex h-10 w-36 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100 ${errors.filingYear ? 'ring-1 ring-red-500' : ''}`}>
                      <SelectValue placeholder="YYYY" />
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-neutral-700">
                      {YEARS.map((y) => (
                        <SelectItem key={y} value={y}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {!values.pending &&
                  (errors.filingMonth ||
                    errors.filingDay ||
                    errors.filingYear) && (
                    <p className="text-sm text-red-500">
                      Filing date is required
                    </p>
                  )}
              </div>

              {/* Pending checkbox and visibility placeholder (if you use visibility) */}
              <div className="col-span-1 flex items-center gap-4 sm:col-span-2">
                <label className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                  <input
                    type="checkbox"
                    checked={!!values.pending}
                    onChange={(e) => handleChange('pending', e.target.checked)}
                    disabled={isSubmitting}
                    className="h-4 w-4 rounded border-neutral-300 text-black dark:text-white"
                  />
                  <span>Pending</span>
                </label>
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
                      ? 'Save'
                      : 'Add'}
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
        title="Delete Copyright/Patent"
        description="Are you sure you want to delete this record? This action cannot be undone."
        confirmText="Delete"
        isLoading={isSubmitting}
      />
    </>
  );
};

export default AddCopyrightPatentDialog;

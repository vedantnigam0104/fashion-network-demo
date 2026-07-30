// packages/ui/AddAppearanceDialog/AddAppearanceDialog.tsx
'use client';

import { Button } from '@shared/ui';
import { AppearanceConstants } from '@shared/ui/constants/global-const';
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
import { ChevronDown, Eye } from 'lucide-react';
import React, { useEffect, useState } from 'react';

interface AddAppearanceDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: AppearanceValues) => Promise<void> | void;
  isLoading?: boolean;
  initialValues?: Partial<AppearanceValues>;
}

export interface AppearanceValues {
  skinTone: string;
  eyeColor: string;
  hairColor: string;
  hairLength: string;
  tattoos: string;
  piercings: string;
  bodyType: string;
  faceShape: string;
  facialHair: string;
  visibility?: 'private' | 'public';
}

const DEFAULT_INITIAL: AppearanceValues = {
  skinTone: '',
  eyeColor: '',
  hairColor: '',
  hairLength: '',
  tattoos: '',
  piercings: '',
  bodyType: '',
  faceShape: '',
  facialHair: '',
  visibility: 'private',
};

// Use constants from look-ups instead of hardcoded values
const OPTIONS = AppearanceConstants;

const AddAppearanceDialog: React.FC<AddAppearanceDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  isLoading = false,
  initialValues,
}) => {
  const [values, setValues] = useState<AppearanceValues>({
    ...DEFAULT_INITIAL,
    ...initialValues,
  });

  useEffect(() => {
    if (isOpen) {
      setValues({ ...DEFAULT_INITIAL, ...initialValues });
    }
  }, [isOpen, initialValues]);

  const handleChange = (field: keyof AppearanceValues, value: string) => {
    // Convert placeholder value back to empty string
    const actualValue = value === 'placeholder' ? '' : value;
    setValues((p) => ({ ...p, [field]: actualValue }));
  };

  const handleSubmit = async () => {
    if (isLoading) {
      return;
    }
    await onSave(values);
    // keep closing to the caller if they want to close here
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex max-h-[90vh] max-w-[95vw] flex-col bg-white p-0 dark:bg-neutral-800 sm:max-w-[640px] md:max-w-[900px]">
        <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-700 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
              Add Appearance
            </DialogTitle>
            {/* optional close handled by Dialog header in your shared implementation */}
          </div>
        </DialogHeader>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 dark:scrollbar-track-neutral-700 dark:scrollbar-thumb-neutral-500 sm:p-6">
          {/* Responsive grid:
              mobile -> 1 column
              sm (>=640px) -> 2 columns
              lg (>=1024px) -> 3 columns
          */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {/* helper to render each select block */}
            {(
              [
                { key: 'skinTone', label: 'Skin tone' },
                { key: 'eyeColor', label: 'Eye color' },
                { key: 'hairColor', label: 'Hair color' },
                { key: 'hairLength', label: 'Hair Length' },
                { key: 'tattoos', label: 'Tattoos' },
                { key: 'piercings', label: 'Piercings' },
                { key: 'bodyType', label: 'Body Type' },
                { key: 'faceShape', label: 'Face Shape' },
                { key: 'facialHair', label: 'Facial hair' },
              ] as { key: keyof AppearanceValues; label: string }[]
            ).map(({ key, label }) => (
              <div key={key} className="space-y-2">
                <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                  {label}
                </Label>

                <Select
                  value={
                    values[key] === ''
                      ? 'placeholder'
                      : (values[key] ?? 'placeholder')
                  }
                  onValueChange={(v) => handleChange(key, v)}
                  disabled={isLoading}>
                  <SelectTrigger
                    className="flex h-10 items-center justify-between rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100"
                    aria-label={label}>
                    <SelectValue placeholder="Select" />
                    <ChevronDown className="h-4 w-4 text-neutral-500" />
                  </SelectTrigger>

                  <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                    {/* fallback options: if specific options exist in OPTIONS use them, else no-op */}
                    {OPTIONS[key as keyof typeof OPTIONS].map((opt) =>
                      // ensure the SelectItem value is a string
                      typeof opt === 'string' ? (
                        <SelectItem
                          key={opt}
                          value={opt === 'Select' ? 'placeholder' : opt}>
                          {opt === 'Select' ? 'Select' : opt}
                        </SelectItem>
                      ) : null,
                    )}
                  </SelectContent>
                </Select>
              </div>
            ))}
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
                className="h-10 min-w-[110px] leading-[36px] sm:h-auto">
                {isLoading ? 'Saving...' : 'Save'}
              </Button>

              <Button
                variant="secondary"
                onClick={onClose}
                disabled={isLoading}
                size="sm"
                className="h-10 min-w-[110px] leading-[36px] sm:h-auto">
                Cancel
              </Button>
            </div>

            <div className="mt-2 flex items-center gap-3 sm:mt-0">
              {/* privacy dropdown (simple local toggle using Select) */}
              <div className="flex items-center gap-2">
                <Select
                  value={values.visibility}
                  onValueChange={(v) => handleChange('visibility', v)}
                  disabled={isLoading}>
                  <SelectTrigger className="h-9 rounded-md bg-gray-100 px-3 text-sm dark:bg-neutral-700 dark:text-neutral-100">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-neutral-500" />
                      <SelectValue placeholder="Private" />
                      <ChevronDown className="h-4 w-4 text-neutral-500" />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="dark:bg-neutral-700 dark:text-neutral-100">
                    <SelectItem value="private">Private</SelectItem>
                    <SelectItem value="public">Public</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddAppearanceDialog;

'use client';

import { Button, Input } from '@shared/ui';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@shared/ui/Dialog/dialog';
import { Label } from '@shared/ui/Label/Label';
import React, { useEffect, useRef, useState } from 'react';

interface ProfileTitleValues {
  title: string;
  description: string;
}

const DEFAULT_INITIAL: ProfileTitleValues = {
  title: '',
  description: '',
};

interface ProfileTitleDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: ProfileTitleValues) => Promise<void> | void;
  isLoading?: boolean;
  initialValues?: Partial<ProfileTitleValues>;
  // optional character limit override
  charLimit?: number;
}

const ProfileTitleDialog: React.FC<ProfileTitleDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  isLoading = false,
  initialValues,
  charLimit = 500,
}) => {
  const [values, setValues] = useState<ProfileTitleValues>({
    ...DEFAULT_INITIAL,
    ...initialValues,
  });
  const [titleError, setTitleError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setValues({ ...DEFAULT_INITIAL, ...initialValues });
      setTitleError(null);
      // reset textarea height on open
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  }, [isOpen, initialValues]);

  const handleChange = (field: keyof ProfileTitleValues, v: string) => {
    if (field === 'description') {
      // enforce char limit
      if (v.length > charLimit) {
        v = v.slice(0, charLimit);
      }
    }
    setValues((p) => ({ ...p, [field]: v }));
  };

  const autoResizeTextarea = (el?: HTMLTextAreaElement | null) => {
    const ta = el ?? textareaRef.current;
    if (!ta) {
      return;
    }
    ta.style.height = 'auto';
    // add a small padding to avoid cropping bottom border on some browsers
    ta.style.height = `${ta.scrollHeight + 2}px`;
  };

  useEffect(() => {
    autoResizeTextarea();
  }, [values.description]);

  const handleSubmit = async () => {
    if (isLoading) {
      return;
    }

    if (!values.title || values.title.trim() === '') {
      setTitleError('Title is required');
      return;
    }

    setTitleError(null);
    await onSave(values);
    onClose();
  };

  const remaining = charLimit - (values.description.length ?? 0);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex max-h-[90vh] max-w-[95vw] flex-col bg-white p-0 dark:bg-neutral-800 sm:max-w-[640px] md:max-w-[700px]">
        <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-700 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
              Profile Title
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 dark:scrollbar-track-neutral-700 dark:scrollbar-thumb-neutral-500 sm:p-6">
          <div className="space-y-3 sm:space-y-4">
            {/* Title */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Title*
              </Label>

              <Input
                id="ProfileTitle"
                value={values.title}
                onChange={(e) => handleChange('title', e.target.value)}
                appearance="soft"
                placeholder="Please enter your profile title"
                disabled={isLoading}
              />
              {titleError ? (
                <div className="text-sm text-red-500">{titleError}</div>
              ) : null}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                Description
              </Label>
              <textarea
                ref={textareaRef}
                aria-label="Profile description"
                value={values.description}
                onChange={(e) => {
                  handleChange('description', e.target.value);
                }}
                onInput={(e) => autoResizeTextarea(e.currentTarget)}
                placeholder="Write about yourself in few words to attract more clients"
                rows={4}
                className="w-full resize-none overflow-hidden rounded-md bg-gray-100 px-3 py-3 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-0 focus-visible:ring-0 active:outline-none active:ring-0 dark:bg-neutral-700 dark:text-neutral-100"
              />
              <div className="text-sm text-neutral-500 dark:text-neutral-400">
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

            {/* optional area reserved: you can add visibility/select here if desired */}
            <div className="mt-2 text-sm text-neutral-500 dark:text-neutral-400 sm:mt-0" />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProfileTitleDialog;

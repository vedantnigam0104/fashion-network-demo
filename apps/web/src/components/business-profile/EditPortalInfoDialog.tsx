'use client';

import * as React from 'react';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogSeparator,
} from '@shared/ui/ThemedDialog';
import { Pencil, X } from 'lucide-react';

interface Props {
  initialTagline?: string;
  initialDescription?: string;
  onSave?: (data: {
    tagline: string;
    description: string;
  }) => void | Promise<void>;
  /** Optional extra classes for the pencil button if you want to position/style it differently */
  buttonClassName?: string;
}

export default function EditPortalInfoModal({
  initialTagline = '',
  initialDescription = '',
  onSave,
  buttonClassName = '',
}: Props) {
  const [open, setOpen] = React.useState(false);
  const [tagline, setTagline] = React.useState(initialTagline);
  const [description, setDescription] = React.useState(initialDescription);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  // reset form each time it opens
  React.useEffect(() => {
    if (!open) {
      return;
    }
    setTagline(initialTagline);
    setDescription(initialDescription);
    setError(null);
  }, [open, initialTagline, initialDescription]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!tagline.trim() || !description.trim()) {
      setError('Please fill out all required fields.');
      return;
    }
    try {
      setSaving(true);
      await onSave?.({
        tagline: tagline.trim(),
        description: description.trim(),
      });
      setOpen(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* The TRIGGER is a real button */}
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Edit portal info"
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 ${buttonClassName}`}>
          <Pencil className="h-4 w-4" />
        </button>
      </DialogTrigger>

      {/* Use className for width; top-right X with DialogClose */}
      <DialogContent className="w-[560px] max-w-[92vw]">
        <DialogClose
          className="absolute right-4 top-5 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          aria-label="Close">
          <X className="h-6 w-6" />
        </DialogClose>

        {/* Header */}
        <div className="px-6 pb-3 pt-5">
          <DialogTitle className="text-[16px] font-semibold text-neutral-900 dark:text-neutral-100">
            Edit Portal Info
          </DialogTitle>
        </div>
        <DialogSeparator />

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-5">
          {/* Tagline */}
          <div>
            <label
              htmlFor="edit-tagline"
              className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
              Tagline <span className="text-red-500">*</span>
            </label>
            <textarea
              id="edit-tagline"
              rows={2}
              placeholder="Add tagline here..."
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="mt-2 w-full rounded-md border border-neutral-200 bg-neutral-100 px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
            />
          </div>

          {/* Business Description */}
          <div>
            <label
              htmlFor="edit-description"
              className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
              Business Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="edit-description"
              rows={4}
              placeholder="Add description here..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-2 w-full rounded-md border border-neutral-200 bg-neutral-100 px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <DialogSeparator className="!mt-6" />

          {/* Footer */}
          <DialogFooter className="items-center justify-end gap-2 px-0 py-4">
            <DialogClose asChild>
              <button
                type="button"
                className="h-9 rounded-full border border-neutral-300 px-4 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800">
                Cancel
              </button>
            </DialogClose>
            <button
              type="submit"
              disabled={saving}
              className="h-9 rounded-full bg-neutral-900 px-5 text-sm font-semibold text-white hover:brightness-95 disabled:opacity-60 dark:bg-white dark:text-neutral-900">
              {saving ? 'Saving…' : 'Save'}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

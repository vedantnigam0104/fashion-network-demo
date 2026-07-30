'use client';

/**
 * AlertModal
 *
 * A generic, reusable confirm/alert dialog — closes a gap flagged in the
 * Angular→React audit: Angular has a shared `alert-modal` component used
 * across many features, but React had no equivalent (each feature that
 * needed a confirmation dialog, e.g. delete-portal/delete-account flows,
 * built its own one-off `Dialog` markup instead). This wraps the
 * existing `Dialog` primitives into a single reusable component so new
 * features can use it directly instead of duplicating the same
 * header/description/footer/button boilerplate again.
 *
 * This does NOT replace any dialog already built and working elsewhere
 * in the app — it's additive, for use going forward.
 */

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '../Dialog';
import { Button } from '../Button';

export interface AlertModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void | Promise<void>;
  isLoading?: boolean;
  /** 'default' for neutral confirmations, 'destructive' for delete/remove-style actions. */
  tone?: 'default' | 'destructive';
}

export default function AlertModal({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  isLoading = false,
  tone = 'default',
}: AlertModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[420px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && (
            <DialogDescription>{description}</DialogDescription>
          )}
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-3">
          <DialogClose asChild>
            <Button
              variant="outline"
              className="rounded-full px-5"
              height="36px"
              disabled={isLoading}>
              {cancelLabel}
            </Button>
          </DialogClose>
          <Button
            className={`rounded-full px-5 ${tone === 'destructive' ? 'bg-red-600 text-white hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800' : ''}`}
            height="36px"
            onClick={onConfirm}
            disabled={isLoading}>
            {isLoading ? 'Please wait…' : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

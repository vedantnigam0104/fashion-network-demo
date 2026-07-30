'use client';

import { Button } from '@shared/ui';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@shared/ui/Dialog/dialog';
import { XCircle } from 'lucide-react';
import React from 'react';

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  // optional: make confirm button variant configurable (e.g. 'black' | 'danger' | 'primary')
  confirmVariant?: 'black' | 'danger' | 'primary' | 'secondary';
  isLoading?: boolean;
  // optional: show a smaller icon instead of large one
  showIcon?: boolean;
  // optional: aria label for dialog
  ariaLabel?: string;
}

const DEFAULTS = {
  title: 'Are you sure?',
  description: 'You will not be able to recover this data?',
  confirmText: 'Delete',
  cancelText: 'Cancel',
};

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = DEFAULTS.title,
  description = DEFAULTS.description,
  confirmText = DEFAULTS.confirmText,
  cancelText = DEFAULTS.cancelText,
  confirmVariant = 'black',
  isLoading = false,
  showIcon = true,
  ariaLabel = 'Confirmation dialog',
}) => {
  const handleConfirm = async () => {
    if (isLoading) return;
    await onConfirm();
    // consumer can decide whether to close — but we'll close by default after confirm
    onClose();
  };

  // map confirmVariant to Button props used in your project (adjust if your Button accepts different variants)
  const confirmButtonVariant =
    confirmVariant === 'danger' ? 'black' : confirmVariant;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-[95vw] bg-white p-6 shadow-2xl dark:bg-neutral-800 sm:max-w-[540px]"
        aria-label={ariaLabel}>
        <DialogHeader className="border-b-0 px-0 pb-4">
          <div className="flex flex-col items-center gap-4">
            {showIcon && (
              <div className="bg-white p-3 dark:bg-neutral-800">
                <XCircle className="h-8 w-8 text-neutral-500 dark:text-neutral-400" />
              </div>
            )}

            <DialogTitle className="text-center text-3xl font-semibold text-neutral-900 dark:text-neutral-100">
              {title}
            </DialogTitle>

            {description && (
              <div className="max-w-[90%] text-center text-base text-neutral-600 dark:text-neutral-400">
                {description}
              </div>
            )}
          </div>
        </DialogHeader>

        <div className="mt-2 border-t border-transparent px-0 pt-2">
          <div className="flex w-full items-center justify-center gap-4">
            <Button
              onClick={onClose}
              disabled={isLoading}
              variant="secondary"
              size="sm"
              className="min-w-[110px] leading-[36px]">
              {cancelText}
            </Button>

            <Button
              onClick={handleConfirm}
              disabled={isLoading}
              variant={confirmButtonVariant as any}
              size="sm"
              className="min-w-[110px] leading-[36px]">
              {isLoading ? 'Processing...' : confirmText}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDialog;

'use client';

import * as React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../Button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ThemedDialog';

// ✅ Import default component + named type
import { ImageCropper, type ImageCropperHandle } from '../ImageCropper';

export type ImageCropperDialogProps = {
  open: boolean;
  onOpenChange: (v: boolean) => void;

  /** Provide either a File or a url */
  file?: File | null;
  src?: string | null;

  title?: React.ReactNode; // "Upload Logo"
  applyText?: string; // "Apply"
  mask?: 'circle' | 'square';
  outputSize?: number; // 512 by default

  /** Export options (wired to cropper.export) */
  exportMimeType?: 'image/png' | 'image/jpeg';
  exportQuality?: number; // JPEG only

  /** Called with the exported cropped File */
  onApply: (file: File) => void;

  /** Optional: header left back action */
  onBack?: () => void;
};

function baseName(name?: string) {
  if (!name) return 'image';
  return name.replace(/\.[^.]+$/, '');
}

const ImageCropperDialog: React.FC<ImageCropperDialogProps> = ({
  open,
  onOpenChange,
  file,
  src,
  title = 'Upload Image',
  applyText = 'Apply',
  mask = 'circle',
  outputSize = 512,
  exportMimeType = 'image/png',
  exportQuality = 0.95,
  onApply,
  onBack,
}) => {
  const ref = React.useRef<ImageCropperHandle>(null);

  const handleApply = async () => {
    const f = await ref.current?.export({
      fileName: baseName(file?.name ?? 'image'),
      mimeType: exportMimeType,
      quality: exportQuality,
    });
    if (f) onApply(f);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="sm" className="overflow-hidden">
        <DialogHeader>
          <div className="flex items-center justify-between">
            {onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-neutral-200 text-neutral-900 hover:opacity-90 dark:bg-neutral-700 dark:text-neutral-100"
                aria-label="Back">
                <ArrowLeft className="h-6 w-6" />
              </button>
            ) : (
              <span className="h-11 w-11" />
            )}

            <DialogTitle className="m-0 text-xl font-semibold">
              {title}
            </DialogTitle>

            <Button
              variant="black"
              size="lg"
              height="44px"
              onClick={handleApply}>
              {applyText}
            </Button>
          </div>
        </DialogHeader>

        <ImageCropper
          ref={ref}
          file={file ?? null}
          src={src ?? null}
          mask={mask}
          outputSize={outputSize}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ImageCropperDialog;

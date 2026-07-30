'use client';

import * as React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '../Avatar';
import { Button } from '../Button';
import { UploadCloud, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ThemedDialog';
import { ImageCropperDialog } from '../ImageCropperDialog';

type ImageUploaderProps = {
  value?: File | null;
  src?: string | null;
  onChange: (file: File | null) => void;
  onRemove?: () => void;

  size?: number;
  shape?: 'circle' | 'rounded';

  label?: React.ReactNode;
  uploadButtonText?: string;
  helperText?: React.ReactNode;
  fallbackText?: string;
  alt?: string;

  accept?: string[];
  disabled?: boolean;

  className?: string;
  labelClassName?: string;
  helperTextClassName?: string;

  uploadButtonVariant?: React.ComponentProps<typeof Button>['variant'];
  uploadButtonSize?: React.ComponentProps<typeof Button>['size'];
  uploadButtonHeight?: string;

  removeButtonVariant?: React.ComponentProps<typeof Button>['variant'];
  removeButtonSize?: React.ComponentProps<typeof Button>['size'];
  removeButtonHeight?: string;

  openInDialog?: boolean;
  openDialogFromAvatar?: boolean;

  dialogTitle?: React.ReactNode;
  dialogCtaText?: string;
  dialogDropHint?: React.ReactNode;
  maxBytes?: number;
  onInvalidFile?: (reason: string) => void;

  enableCropper?: boolean;
  cropOutputSize?: number;
  cropMimeType?: 'image/png' | 'image/jpeg';
  cropQuality?: number;
  cropApplyText?: string;
};

const DEFAULT_ACCEPT = ['image/png', 'image/jpeg', 'image/webp'];
const DEFAULT_MAX_BYTES = 5 * 1024 * 1024; // 5MB

export default function ImageUploader({
  value,
  src = null,
  onChange,
  onRemove,
  size = 80,
  shape = 'circle',

  label = 'Company Logo',
  uploadButtonText,
  helperText = (
    <>
      Min Dimension <span className="tabular-nums">150 × 150</span>px
    </>
  ),
  fallbackText = 'LOGO',
  alt = 'Image preview',

  accept = DEFAULT_ACCEPT,
  disabled,

  className,
  labelClassName,
  helperTextClassName,

  uploadButtonVariant = 'outline',
  uploadButtonSize = 'sm',
  uploadButtonHeight = '36px',

  removeButtonVariant = 'ghost',
  removeButtonSize = 'sm',
  removeButtonHeight = '36px',

  openInDialog = true,
  openDialogFromAvatar = false,

  dialogTitle = 'Upload Logo',
  dialogCtaText = 'Upload Photo',
  dialogDropHint = 'or drag and drop here to upload',
  maxBytes = DEFAULT_MAX_BYTES,
  onInvalidFile,

  enableCropper = true,
  cropOutputSize = 512,
  cropMimeType = 'image/png',
  cropQuality = 0.95,
  cropApplyText = 'Apply',
}: ImageUploaderProps) {
  const nativeInputRef = React.useRef<HTMLInputElement>(null);
  const dialogInputRef = React.useRef<HTMLInputElement>(null);

  const [preview, setPreview] = React.useState<string | null>(src);
  const [isUploadDialogOpen, setUploadDialogOpen] = React.useState(false);
  const [isCropDialogOpen, setCropDialogOpen] = React.useState(false);
  const [dragOver, setDragOver] = React.useState(false);
  const [localError, setLocalError] = React.useState<string | null>(null);

  // File waiting for crop
  const [pendingFile, setPendingFile] = React.useState<File | null>(null);

  // A local optimistic preview (blob URL) to bridge until parent echoes new value
  const localPreviewRef = React.useRef<string | null>(null);

  /**
   * Preview priority (most recent & relevant wins):
   * 1) Parent `value` (File)         → blob URL (and revoke any local blob)
   * 2) Local optimistic blob preview → while parent hasn't echoed back yet
   * 3) Remote `src` (server image)
   */
  React.useEffect(() => {
    // 1) Parent value takes precedence
    if (value instanceof File) {
      const url = URL.createObjectURL(value);
      setPreview(url);

      // Parent has echoed back: cleanup our local preview if any
      if (localPreviewRef.current) {
        URL.revokeObjectURL(localPreviewRef.current);
        localPreviewRef.current = null;
      }

      return () => URL.revokeObjectURL(url);
    }

    // 2) Fall back to our local optimistic preview if present
    if (localPreviewRef.current) {
      setPreview(localPreviewRef.current);
      return;
    }

    // 3) Finally, use the provided src (can be null)
    setPreview(src ?? null);
  }, [value, src]);

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      if (localPreviewRef.current) {
        URL.revokeObjectURL(localPreviewRef.current);
        localPreviewRef.current = null;
      }
    };
  }, []);

  /* -------------------------- validation helpers -------------------------- */
  const isAccepted = React.useCallback(
    (file: File) => (accept?.length ? accept.includes(file.type) : true),
    [accept],
  );

  const validate = React.useCallback(
    (file: File) => {
      if (!isAccepted(file)) return 'Only JPEG, PNG or WEBP allowed';
      if (file.size > maxBytes)
        return `Max size is ${Math.round(maxBytes / (1024 * 1024))} MB`;
      return undefined;
    },
    [isAccepted, maxBytes],
  );

  const startCropFlow = React.useCallback(
    (file: File) => {
      if (enableCropper) {
        setPendingFile(file);
        setUploadDialogOpen(false);
        setCropDialogOpen(true);
      } else {
        // No cropper → commit immediately
        setLocalError(null);
        onChange(file);

        // Optimistic local preview until parent echoes the same file
        const url = URL.createObjectURL(file);
        if (localPreviewRef.current)
          URL.revokeObjectURL(localPreviewRef.current);
        localPreviewRef.current = url;
        setPreview(url);

        setUploadDialogOpen(false);
      }
    },
    [enableCropper, onChange],
  );

  const handleFileFromInput = (file?: File | null) => {
    if (!file) return;
    const msg = validate(file);
    if (msg) {
      setLocalError(msg);
      onInvalidFile?.(msg);
      return;
    }
    setLocalError(null);
    startCropFlow(file);
  };

  /* ------------------------------- UI events ------------------------------ */
  const openPicker = () => {
    if (openInDialog) setUploadDialogOpen(true);
    else nativeInputRef.current?.click();
  };

  const onAvatarClick = () => {
    if (disabled) return;
    if (openDialogFromAvatar) setUploadDialogOpen(true);
    else nativeInputRef.current?.click();
  };

  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    handleFileFromInput(file);
  };

  const dim = `${size}px`;
  const showRemove = typeof onRemove === 'function' && (preview || value);

  return (
    <>
      <div className={cn('flex items-center gap-4', className)}>
        {/* Thumbnail / trigger */}
        <button
          type="button"
          disabled={disabled}
          onClick={onAvatarClick}
          className={cn(
            'group relative inline-flex shrink-0 items-center justify-center overflow-hidden',
            'bg-neutral-800/50 ring-1 ring-inset ring-neutral-700/60',
            'transition-colors hover:bg-neutral-800/70 disabled:opacity-60',
            shape === 'circle' ? 'rounded-full' : 'rounded-md',
          )}
          style={{ width: dim, height: dim }}
          aria-label={typeof label === 'string' ? label : 'Image uploader'}>
          <Avatar
            className={cn(
              'h-full w-full',
              shape === 'circle' ? 'rounded-full' : 'rounded-md',
            )}>
            {preview ? (
              <AvatarImage src={preview} alt={alt} className="object-cover" />
            ) : (
              <AvatarFallback className="bg-neutral-700 text-neutral-400">
                {fallbackText}
              </AvatarFallback>
            )}
          </Avatar>

          <span className="pointer-events-none absolute inset-0 hidden items-center justify-center bg-black/30 text-white group-hover:flex">
            <UploadCloud className="h-5 w-5" />
          </span>
        </button>

        <div className="flex min-w-0 flex-col gap-1">
          {label ? (
            <p className={cn('text-sm font-medium', labelClassName)}>{label}</p>
          ) : null}

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant={uploadButtonVariant}
              size={uploadButtonSize}
              height={uploadButtonHeight}
              disabled={disabled}
              onClick={openPicker}>
              {uploadButtonText ?? (preview ? 'Change' : 'Upload')}
            </Button>

            {showRemove ? (
              <Button
                type="button"
                variant={removeButtonVariant}
                size={removeButtonSize}
                height={removeButtonHeight}
                disabled={disabled}
                onClick={() => {
                  if (localPreviewRef.current) {
                    URL.revokeObjectURL(localPreviewRef.current);
                    localPreviewRef.current = null;
                  }
                  setPreview(null);
                  onChange(null);
                  onRemove?.();
                }}
                aria-label="Remove image"
                title="Remove">
                <X className="mr-1" />
                Remove
              </Button>
            ) : null}

            {helperText ? (
              <p
                className={cn(
                  'text-sm text-neutral-500 dark:text-neutral-400',
                  helperTextClassName,
                )}>
                {helperText}
              </p>
            ) : null}
          </div>

          {/* Hidden native input (used when openInDialog = false) */}
          <input
            ref={nativeInputRef}
            type="file"
            accept={accept.join(',')}
            className="hidden"
            disabled={disabled}
            onChange={(e) => handleFileFromInput(e.target.files?.[0] ?? null)}
          />
        </div>
      </div>

      {/* Upload modal (button + drag & drop) */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent showClose size="sm">
          <DialogHeader>
            <DialogTitle className="text-bold">{dialogTitle}</DialogTitle>
          </DialogHeader>

          <div className="px-6 py-6 sm:px-8 sm:py-8">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              className={cn(
                'rounded-lg border-2 border-dashed',
                dragOver
                  ? 'border-neutral-400 bg-neutral-800/60'
                  : 'border-neutral-600/70 bg-neutral-800/30',
                'px-4 py-10 text-center sm:px-6 sm:py-12',
              )}>
              <Button
                variant="black"
                height="38px"
                className="font-bold"
                onClick={() => dialogInputRef.current?.click()}>
                {dialogCtaText}
              </Button>

              <p className="mt-5 text-lg font-medium text-neutral-400 sm:text-xl">
                {dialogDropHint}
              </p>

              <input
                ref={dialogInputRef}
                type="file"
                accept={accept.join(',')}
                className="hidden"
                onChange={(e) =>
                  handleFileFromInput(e.target.files?.[0] ?? null)
                }
              />
            </div>

            {localError ? (
              <p className="mt-3 text-sm text-red-500" role="alert">
                {localError}
              </p>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>

      {/* Crop/transform modal */}
      <ImageCropperDialog
        open={isCropDialogOpen}
        onOpenChange={setCropDialogOpen}
        file={pendingFile}
        title={dialogTitle}
        applyText={cropApplyText}
        mask={shape === 'circle' ? 'circle' : 'square'}
        outputSize={cropOutputSize}
        exportMimeType={cropMimeType}
        exportQuality={cropQuality}
        onBack={() => {
          setCropDialogOpen(false);
          setUploadDialogOpen(true);
        }}
        onApply={(cropped) => {
          // 1) Optimistic local preview
          const url = URL.createObjectURL(cropped);
          if (localPreviewRef.current) {
            URL.revokeObjectURL(localPreviewRef.current);
          }
          localPreviewRef.current = url;
          setPreview(url);

          // 2) Send to parent (for API/state)
          onChange(cropped);

          // 3) Close dialogs & clear pending
          setPendingFile(null);
          setCropDialogOpen(false);
          setUploadDialogOpen(false);
        }}
      />
    </>
  );
}

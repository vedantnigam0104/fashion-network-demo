'use client';

import * as React from 'react';
import { cn } from '../lib/utils';
import { UploadCloud, ZoomIn, ZoomOut, X, Save } from 'lucide-react';

// ===== Props =====
// - onChange: called with the final processed File after user clicks Save.
// - onSave: optional async hook – e.g., perform the API call to upload the file.
// - aspect: optional crop aspect ratio (w/h). default 1 (square)
// - maxOutput: optional max output size in pixels for the longest side (default 1024)
// - helper/error/className are preserved

type Props = {
  value?: File | null;
  onChange: (file: File | null) => void;
  /** Optionally upload after local processing */
  onSave?: (file: File) => Promise<void> | void;
  className?: string;
  error?: string;
  helper?: string;
  /** Crop aspect ratio (width/height). Default: 1 (square) */
  aspect?: number;
  /** Max output size in px for the longest side */
  maxOutput?: number;
  showSubtext?: boolean;
};

const ACCEPT = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTES = 5 * 1024 * 1024; // 5MB

export function DropzoneImage({
  value,
  onChange,
  onSave,
  className,
  error,
  helper,
  aspect = 1,
  maxOutput = 1024,
  showSubtext = true,
}: Props) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [isOver, setIsOver] = React.useState(false);
  const [localError, setLocalError] = React.useState<string | undefined>(
    undefined,
  );

  // ===== Editor state =====
  const [editorOpen, setEditorOpen] = React.useState(false);
  const [imgSrc, setImgSrc] = React.useState<string | null>(null);
  const imgRef = React.useRef<HTMLImageElement | null>(null);

  // pan & zoom state (user controlled)
  const [scale, setScale] = React.useState(1);
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  const dragState = React.useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({
    dragging: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const VIEWPORT_SIZE = 320; // px for on-screen crop box

  function validate(file: File) {
    if (!ACCEPT.includes(file.type)) return 'Only JPEG, PNG or WEBP allowed';
    if (file.size > MAX_BYTES) return 'Max size is 5 MB';
    return undefined;
  }

  function handleFiles(files: FileList | null) {
    const f = files?.[0];
    if (!f) return;

    const msg = validate(f);
    setLocalError(msg);
    if (msg) {
      onChange(null);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImgSrc(reader.result as string);
      setScale(1);
      setOffset({ x: 0, y: 0 });
      setEditorOpen(true);
    };
    reader.readAsDataURL(f);
  }

  // ===== Drag to pan =====
  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    dragState.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragState.current.dragging) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    setOffset({
      x: dragState.current.origX + dx,
      y: dragState.current.origY + dy,
    });
  };

  const onPointerUp = (e: React.PointerEvent) => {
    dragState.current.dragging = false;
    (e.target as Element).releasePointerCapture?.(e.pointerId);
  };

  // ===== Helpers =====
  function getOutputSize(naturalW: number, naturalH: number) {
    // We export a square/rect canvas based on aspect
    const targetW = aspect >= 1 ? maxOutput : Math.round(maxOutput * aspect);
    const targetH = aspect >= 1 ? Math.round(maxOutput / aspect) : maxOutput;
    return { targetW, targetH };
  }

  async function generateCroppedFile(): Promise<File | null> {
    if (!imgRef.current) return null;
    const img = imgRef.current;
    const naturalW = img.naturalWidth;
    const naturalH = img.naturalHeight;

    const { targetW, targetH } = getOutputSize(naturalW, naturalH);

    // Create an offscreen canvas at export resolution
    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Compute how the on-screen transform maps to the full-res image.
    // On-screen we render the image centered inside a viewport (VIEWPORT_SIZE x VIEWPORT_SIZE/aspect)
    const viewportW = VIEWPORT_SIZE;
    const viewportH = Math.round(VIEWPORT_SIZE / aspect);

    // Determine base fit so the image covers the viewport at scale=1
    const scaleToCover = Math.max(viewportW / naturalW, viewportH / naturalH);
    const appliedScale = scaleToCover * scale;

    // The offset state is in screen pixels relative to the center.
    // Map offset from screen coords -> natural image pixels at export scale.
    const scaleRatio = targetW / viewportW; // export pixels per screen pixel (horizontally)

    // Compute top-left of image on the export canvas
    const imgRenderW = naturalW * appliedScale * scaleRatio;
    const imgRenderH = naturalH * appliedScale * scaleRatio;

    const centerX = targetW / 2 + offset.x * scaleRatio;
    const centerY = targetH / 2 + offset.y * scaleRatio;

    const drawX = centerX - imgRenderW / 2;
    const drawY = centerY - imgRenderH / 2;

    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, drawX, drawY, imgRenderW, imgRenderH);

    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.92),
    );
    if (!blob) return null;

    const filename = (value?.name || 'image')
      .replace(/\.(jpeg|jpg|png|webp)$/i, '')
      .concat('.jpg');
    return new File([blob], filename, { type: 'image/jpeg' });
  }

  async function handleSave() {
    const file = await generateCroppedFile();
    if (!file) return;
    onChange(file);
    try {
      if (onSave) {
        await onSave(file); // let the parent perform the API upload
      }
      setEditorOpen(false);
    } catch (e) {
      // surface upload errors as localError but keep editor open for retry
      setLocalError((e as Error)?.message || 'Upload failed');
    }
  }

  return (
    <div className={cn('w-full', className)}>
      {/* Trigger / Drop area */}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsOver(true);
        }}
        onDragLeave={() => setIsOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          'flex h-full w-full items-center justify-center rounded-md border-2 border-dashed',
          'bg-white text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300',
          isOver
            ? 'border-neutral-400 dark:border-neutral-500'
            : 'border-neutral-300 dark:border-neutral-700',
          'transition-colors',
        )}>
        <div className="flex flex-col gap-3">
          {showSubtext && (
            <div className="flex items-center justify-center">
              <UploadCloud
                size={40}
                className="text-neutral-600 dark:text-neutral-500"
              />
            </div>
          )}
          <p className="text-sm font-medium text-neutral-600 dark:bg-neutral-800 dark:text-white">
            Add a cover photo: Click or drop here
          </p>
          {showSubtext && (
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              JPEG, PNG, or WEBP images up to 5 MB
            </p>
          )}
        </div>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT.join(',')}
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {value ? (
        <p className="mt-2 truncate text-xs text-neutral-700 dark:text-neutral-300">
          Selected: {value.name}
        </p>
      ) : null}

      {helper && !error && !localError && (
        <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
          {helper}
        </p>
      )}
      {(error || localError) && (
        <p className="mt-1 text-sm text-red-500">{error || localError}</p>
      )}

      {/* ===== Inline Editor Modal ===== */}
      {editorOpen && imgSrc && (
        <div
          className={cn(
            'fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4',
          )}
          role="dialog"
          aria-modal="true">
          <div
            className={cn(
              'relative w-full max-w-3xl rounded-lg border border-neutral-200 bg-white text-neutral-900 shadow-xl dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50',
            )}>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3 dark:border-neutral-700">
              <h3 className="text-sm font-semibold">
                Adjust image (drag to reposition, zoom to resize)
              </h3>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="rounded p-1 hover:bg-neutral-800"
                aria-label="Close editor">
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="grid gap-4 p-4 md:grid-cols-[1fr,240px]">
              {/* Crop viewport */}
              <div className="flex items-center justify-center">
                <div
                  className="relative overflow-hidden rounded-md border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800"
                  style={{
                    width: VIEWPORT_SIZE,
                    height: Math.round(VIEWPORT_SIZE / aspect),
                  }}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}>
                  {/* Image element used for sizing & export; visually transformed via CSS for smooth interaction */}
                  <img
                    ref={imgRef}
                    src={imgSrc}
                    alt="to edit"
                    draggable={false}
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
                      transformOrigin: 'center center',
                      userSelect: 'none',
                      pointerEvents: 'none',
                    }}
                    className="select-none will-change-transform"
                    onLoad={(e) => {
                      // Ensure the image covers the viewport at scale=1 visually
                      const target = e.currentTarget;
                      const nw = target.naturalWidth;
                      const nh = target.naturalHeight;
                      const scaleToCover = Math.max(
                        VIEWPORT_SIZE / nw,
                        VIEWPORT_SIZE / aspect / nh,
                      );
                      // We bake this base scale into a CSS variable by multiplying into current scale
                      // but to keep UX simple, we keep `scale` as user scale and apply base in inline style calculation during export.
                      // Here we just ensure the displayed base fits by sizing the element via width/height to cover at scale=1.
                      const base = Math.max(
                        VIEWPORT_SIZE / nw,
                        VIEWPORT_SIZE / aspect / nh,
                      );
                      (target.style as any).width = `${nw * base}px`;
                      (target.style as any).height = `${nh * base}px`;
                    }}
                  />

                  {/* Grid overlay / frame */}
                  <div className="pointer-events-none absolute inset-0 ring-2 ring-white/40" />
                </div>
              </div>

              {/* Controls */}
              <div className="flex flex-col gap-4">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                    <ZoomOut size={14} /> Zoom <ZoomIn size={14} />
                  </label>
                  <input
                    type="range"
                    min={0.5}
                    max={3}
                    step={0.01}
                    value={scale}
                    onChange={(e) => setScale(parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setOffset({ x: 0, y: 0 })}
                    className="rounded border border-neutral-300 px-3 py-2 text-sm hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800">
                    Center
                  </button>
                  <button
                    type="button"
                    onClick={() => setScale(1)}
                    className="rounded border border-neutral-300 px-3 py-2 text-sm hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800">
                    Reset zoom
                  </button>
                </div>

                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  <p>Tip: drag the image to re-position inside the frame.</p>
                  <p>Output: JPEG, up to {maxOutput}px longest side.</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 border-t border-neutral-200 px-4 py-3 dark:border-neutral-700">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="inline-flex items-center gap-2 rounded border border-neutral-300 px-3 py-2 text-sm hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800">
                <X size={16} /> Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded bg-white px-3 py-2 text-sm font-medium text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-100">
                <Save size={16} /> Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

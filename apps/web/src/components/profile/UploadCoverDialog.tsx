import { RotateCw, Target, ZoomIn, ZoomOut } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

/**
 * UploadCoverDialog
 *
 * Props:
 * - onClose?: () => void
 * - onApply?: (blob: Blob | null) => void
 *
 * Behavior:
 * - Initial state: dropzone to upload image
 * - After upload: shows editor with header (Back, title, Apply)
 * - Zoom in/out, center, rotate (buttons with tooltips)
 * - Drag image to pan, drag horizontal white lines to change crop top/bottom
 * - Apply -> produces cropped image as Blob and triggers onApply
 */
type Props = {
  onClose?: () => void;
  onApply?: (blob: Blob | null) => void;
  isLoading?: boolean;
};

const UploadCoverDialog: React.FC<Props> = ({
  onClose,
  onApply,
  isLoading,
}) => {
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // image transform states
  const [scale, setScale] = useState(1);
  const [rotate, setRotate] = useState(0); // degrees
  const [offset, setOffset] = useState({ x: 0, y: 0 }); // pan in px

  // crop lines measured from container top in px
  const [cropTop, setCropTop] = useState(60);
  const [cropBottom, setCropBottom] = useState(260);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // dragging states
  const draggingImageRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);

  // crop line dragging
  const draggingLineRef = useRef<null | 'top' | 'bottom'>(null);

  // file input ref
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    // set initial crop area to center band when container is known
    const el = containerRef.current;
    if (el) {
      const h = el.clientHeight;
      setCropTop(Math.round(h * 0.2));
      setCropBottom(Math.round(h * 0.75));
    }
  }, [fileUrl]); // recalc when new image loads

  // load file as object url
  const handleFile = (file: File | null) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFileUrl(url);
    setFileName(file.name);
    // reset transforms
    setScale(1);
    setRotate(0);
    setOffset({ x: 0, y: 0 });
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  // Image pointer handlers (pan)
  const onPointerDownImage = (e: React.PointerEvent) => {
    draggingImageRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const onPointerUpImage = (e: React.PointerEvent) => {
    draggingImageRef.current = false;
    lastPointerRef.current = null;
    try {
      (e.target as Element).releasePointerCapture(e.pointerId);
    } catch {}
  };

  const onPointerMoveImage = (e: React.PointerEvent) => {
    if (!draggingImageRef.current || !lastPointerRef.current) return;
    const last = lastPointerRef.current;
    const dy = e.clientY - last.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    setOffset((o) => ({ x: o.x, y: o.y + dy })); // Only allow vertical movement
  };

  // Crop line pointer handlers
  const onPointerDownLine =
    (which: 'top' | 'bottom') => (e: React.PointerEvent) => {
      draggingLineRef.current = which;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      (e.target as Element).setPointerCapture(e.pointerId);
      e.stopPropagation();
    };
  const onPointerUpLine = (e: React.PointerEvent) => {
    draggingLineRef.current = null;
    lastPointerRef.current = null;
    try {
      (e.target as Element).releasePointerCapture(e.pointerId);
    } catch {}
  };
  const onPointerMoveContainer = (e: React.PointerEvent) => {
    if (!draggingLineRef.current || !lastPointerRef.current) return;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    const el = containerRef.current;
    if (!el) return;
    const h = el.clientHeight;
    if (draggingLineRef.current === 'top') {
      setCropTop((t) => {
        const min = 0;
        const max = Math.max(10, cropBottom - 40);
        return Math.min(max, Math.max(min, t + dy));
      });
    } else {
      setCropBottom((b) => {
        const min = Math.min(cropTop + 40, h - 10);
        const max = h;
        return Math.min(max, Math.max(min, b + dy));
      });
    }
  };

  // controls
  const zoom = (step: number) =>
    setScale((s) => Math.max(0.2, +(s + step).toFixed(3)));
  const rotateBy = (deg: number) => setRotate((r) => (r + deg) % 360);
  const centerImage = () => {
    setOffset({ x: 0, y: 0 }); // Keep x at 0 since we only allow vertical movement
    setScale(1);
    setRotate(0);
  };

  // Apply/crop to canvas
  const handleApply = async () => {
    if (!fileUrl || !imgRef.current || !containerRef.current) return;

    const img = imgRef.current;
    const container = containerRef.current;

    // compute visible crop region in image coordinates
    // Steps:
    // - We know image natural size (nw, nh)
    // - We are rendering the image with CSS transform: scale and rotate and translate offset.
    // - To simplify: render original image centered in container, apply scale and offset.
    // We'll draw the transformed image to an offscreen canvas and then extract the region between cropTop and cropBottom mapped to image pixels.

    // Create an offscreen canvas large enough to draw the transformed image at its displayed scale
    const nw = img.naturalWidth;
    const nh = img.naturalHeight;

    // determine displayed size of the image unrotated for drawing baseline:
    // we will fit the image so that its rendered width/height ratio matches container scale baseline:
    // Let's compute a base fit scale: fit image such that it covers container along the larger dimension (cover)
    const cw = container.clientWidth;
    const ch = container.clientHeight;

    // compute base scale to map image native px -> displayed px at scale=1
    // We use a "cover" approach so that at scale=1 the image fills the container (similar to background-size: cover)
    const scaleCover = Math.max(cw / nw, ch / nh);
    const dispW = nw * scaleCover * scale;
    const dispH = nh * scaleCover * scale;

    // create canvas
    // For rotation we need a canvas that can fit rotated rectangle; use a canvas that fits dispW x dispH plus offset margin
    const canvas = document.createElement('canvas');
    // We'll draw at image native density by dividing later - keep canvas same pixel size as display to simplify
    canvas.width = Math.round(dispW);
    canvas.height = Math.round(dispH);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw the image onto canvas with applied rotation around center
    // Reset
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // translate to center
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rotate * Math.PI) / 180);
    // draw image such that its center aligns with canvas center
    // compute draw size (before rotate)
    const drawW = dispW;
    const drawH = dispH;
    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();

    // Now compute crop rectangle in canvas coordinates.
    // The displayed image on the screen has additional offset translations (offset.x, offset.y) applied as CSS translate.
    // We applied none of the offset to canvas draw; to reflect panning offsets into canvas crop, shift crop coordinates accordingly.

    // The container shows the canvas visually centered at container center + offset.
    // So the top-left of the image on the container is:
    // imageLeftOnContainer = containerCenterX - dispW/2 + offset.x
    // cropTop and cropBottom are in container coordinate system (relative to container top).
    // We want to map from container Y -> canvas Y (canvas coordinate 0..canvas.height)
    const containerCenterX = cw / 2;
    const containerCenterY = ch / 2;
    const imageLeftOnContainer = containerCenterX - dispW / 2 + offset.x;
    const imageTopOnContainer = containerCenterY - dispH / 2 + offset.y;

    // The visible crop area in container coords:
    const cropY = cropTop;
    const cropH = cropBottom - cropTop;
    // Now map these container coords into canvas coords (0..canvas.height)
    const cropInCanvasY = cropY - imageTopOnContainer;
    // the same X-wise we will crop full width (centered)
    const cropInCanvasX = 0 - imageLeftOnContainer;
    const cropInCanvasW = canvas.width;
    const cropInCanvasH = cropH;

    // But cropInCanvasX may be negative or positive; we need to create a result canvas of width equal to crop width
    // Let's create final canvas sized to container width (we'll match container width in px) and crop height in px
    const resultCanvas = document.createElement('canvas');
    resultCanvas.width = Math.round(cw);
    resultCanvas.height = Math.round(cropH);
    const rctx = resultCanvas.getContext('2d');
    if (!rctx) return;

    // Draw portion from rotated canvas to result canvas.
    // We need to draw from (cropInCanvasX, cropInCanvasY) rectangle of the rotated canvas.
    // But the rotated canvas may be smaller than that rectangle; drawing will clip automatically.
    // Because canvas width corresponds to dispW, but container width could be larger or smaller; we map the x translation so that container X maps to result canvas X.

    // On the screen, container's left corresponds to resultCanvas x=0.
    // In the rotated canvas, container's left corresponds to x = 0 - imageLeftOnContainer.
    const sx = Math.round(0 - imageLeftOnContainer);
    const sy = Math.round(cropInCanvasY);
    const sWidth = Math.round(cw);
    const sHeight = Math.round(cropH);

    try {
      rctx.fillStyle = '#fff';
      rctx.fillRect(0, 0, resultCanvas.width, resultCanvas.height);
      rctx.drawImage(
        canvas,
        sx,
        sy,
        sWidth,
        sHeight,
        0,
        0,
        resultCanvas.width,
        resultCanvas.height,
      );
    } catch (err) {
      console.error('crop draw error', err);
      // fallback: just return null
      if (onApply) onApply(null);
      return;
    }

    // convert to blob
    resultCanvas.toBlob((blob) => {
      if (onApply) onApply(blob);
    }, 'image/png');
  };

  const handleBack = () => {
    // go back to initial upload screen
    setFileUrl(null);
    setFileName(null);
    // reset
    setScale(1);
    setRotate(0);
    setOffset({ x: 0, y: 0 });
    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Dark backdrop overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50" />

      {/* Dialog content */}
      <div className="relative w-[300px] max-w-[95%] rounded-md bg-white shadow-lg dark:bg-neutral-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-4 py-3 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            {fileUrl ? (
              <button
                onClick={handleBack}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700"
                aria-label="Back"
                title="Back">
                ←
              </button>
            ) : null}
            <h3 className="text-sm font-medium">Upload Cover Picture</h3>
          </div>
          <div>
            {fileUrl ? (
              <button
                onClick={handleApply}
                disabled={isLoading}
                className="rounded-full bg-black px-4 py-1 text-sm text-white shadow disabled:cursor-not-allowed disabled:opacity-50"
                title="Apply">
                {isLoading ? 'Applying...' : 'Apply'}
              </button>
            ) : (
              <button
                onClick={() => {
                  setFileUrl(null);
                  setFileName(null);
                  if (onClose) onClose();
                }}
                className="rounded-full border px-3 py-1"
                title="Cancel">
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {!fileUrl ? (
            // Upload / drag-n-drop screen
            <div
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              className={`rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
                isDragging
                  ? 'border-blue-400 bg-blue-50'
                  : 'border-gray-300 bg-transparent'
              }`}>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                }}
              />
              <button
                className="inline-block rounded-full bg-black px-6 py-2 text-white"
                onClick={() => fileInputRef.current?.click()}>
                Upload Photo
              </button>
              <div className="mt-4 text-sm text-gray-500">
                or drag and drop here to upload
              </div>
            </div>
          ) : (
            // Editor
            <div className="flex flex-col gap-4">
              <div
                ref={containerRef}
                onPointerMove={onPointerMoveContainer}
                onPointerUp={(e) => {
                  // ensure pointer up handles for lines
                  draggingLineRef.current = null;
                  lastPointerRef.current = null;
                }}
                className="relative mx-auto h-[360px] w-full overflow-hidden rounded-md bg-neutral-200 dark:bg-neutral-800">
                {/* Grey overlays top and bottom */}
                <div
                  style={{ top: 0, height: cropTop }}
                  className="pointer-events-none absolute left-0 right-0 bg-black bg-opacity-50"
                />
                <div
                  style={{ top: cropBottom, bottom: 0 }}
                  className="pointer-events-none absolute left-0 right-0 bg-black bg-opacity-50"
                />

                {/* Crop lines (draggable) */}
                <div
                  role="separator"
                  onPointerDown={onPointerDownLine('top')}
                  onPointerUp={onPointerUpLine}
                  onPointerMove={(e) => {
                    if (draggingLineRef.current === 'top')
                      onPointerMoveContainer(e);
                  }}
                  style={{ top: cropTop - 1 }}
                  className="absolute left-0 right-0 z-30 h-[2px] cursor-row-resize bg-white"
                  title="Drag to adjust top crop"
                />
                <div
                  role="separator"
                  onPointerDown={onPointerDownLine('bottom')}
                  onPointerUp={onPointerUpLine}
                  onPointerMove={(e) => {
                    if (draggingLineRef.current === 'bottom')
                      onPointerMoveContainer(e);
                  }}
                  style={{ top: cropBottom - 1 }}
                  className="absolute left-0 right-0 z-30 h-[2px] cursor-row-resize bg-white"
                  title="Drag to adjust bottom crop"
                />

                {/* Image */}
                <div
                  className="absolute bottom-0 left-0 right-0 top-0 z-10 flex touch-none items-center justify-center"
                  style={{ cursor: 'grab' }}>
                  {fileUrl && (
                    <img
                      ref={imgRef}
                      src={fileUrl}
                      alt="uploaded"
                      draggable={false}
                      onPointerDown={onPointerDownImage}
                      onPointerUp={onPointerUpImage}
                      onPointerMove={onPointerMoveImage}
                      onDoubleClick={() =>
                        setScale((s) => Math.min(3, s + 0.2))
                      }
                      style={{
                        transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale}) rotate(${rotate}deg)`,
                        maxWidth: 'none',
                        // ensure image size large enough to pan:
                        width: 'auto',
                        height: 'auto',
                        // We'll set a base size to cover container
                        maxHeight: 'none',
                        // center baseline
                        position: 'relative',
                        userSelect: 'none',
                      }}
                      onLoad={() => {
                        // ensure initial sizing by forcing re-eval of crop area
                        const el = containerRef.current;
                        if (el) {
                          const h = el.clientHeight;
                          setCropTop(Math.round(h * 0.2));
                          setCropBottom(Math.round(h * 0.75));
                        }
                      }}
                    />
                  )}
                </div>

                {/* bottom toolbar icons (zoom, zoom out, center, rotate) */}
                <div className="absolute bottom-3 left-0 right-0 z-40 flex justify-center">
                  <div className="flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 shadow dark:bg-neutral-900/90">
                    <button
                      onClick={() => zoom(-0.12)}
                      className="rounded-full p-2 hover:bg-neutral-100"
                      title="Zoom out"
                      aria-label="Zoom out">
                      <ZoomOut size={16} />
                    </button>
                    <button
                      onClick={() => zoom(0.12)}
                      className="rounded-full p-2 hover:bg-neutral-100"
                      title="Zoom in"
                      aria-label="Zoom in">
                      <ZoomIn size={16} />
                    </button>

                    <button
                      onClick={centerImage}
                      className="rounded-full p-2 hover:bg-neutral-100"
                      title="Focus center"
                      aria-label="Focus center">
                      <Target size={16} />
                    </button>
                    <button
                      onClick={() => rotateBy(90)}
                      className="rounded-full p-2 hover:bg-neutral-100"
                      title="Rotate"
                      aria-label="Rotate">
                      <RotateCw size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* image meta + controls for accessibility */}
              <div className="flex items-center justify-between">
                <div className="text-sm text-neutral-600 dark:text-neutral-300">
                  {fileName}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      // reset image transforms
                      setScale(1);
                      setRotate(0);
                      setOffset({ x: 0, y: 0 });
                    }}
                    className="rounded border px-3 py-1">
                    Reset
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadCoverDialog;

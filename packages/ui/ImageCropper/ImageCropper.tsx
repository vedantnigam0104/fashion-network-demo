'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Maximize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

export type ImageCropperHandle = {
  export: (args?: {
    fileName?: string;
    mimeType?: 'image/png' | 'image/jpeg';
    quality?: number; // JPEG only
  }) => Promise<File>;
  fit: () => void;
};

export type ImageCropperProps = {
  file?: File | null;
  src?: string | null;
  outputSize?: number; // default 512
  mask?: 'circle' | 'square'; // default 'circle'
  showToolbar?: boolean; // default true
  className?: string;
  initialScale?: number;
  initialRotation?: number; // degrees
};

const MAX_SCALE = 8;
const STAGE_EDGE_PADDING = 8; // px visual padding from stage edge for mask/ring
const RING_THICKNESS = 2; // px

function useImage(url: string | null) {
  const [img, setImg] = React.useState<HTMLImageElement | null>(null);
  React.useEffect(() => {
    if (!url) {
      setImg(null);
      return;
    }
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => setImg(image);
    image.src = url;
    return () => setImg(null);
  }, [url]);
  return img;
}

const rad = (deg: number) => (deg * Math.PI) / 180;

function measureStage(el: HTMLDivElement | null) {
  if (!el) return { w: 0, h: 0, min: 0 };
  const r = el.getBoundingClientRect();
  const w = Math.max(0, r.width);
  const h = Math.max(0, r.height);
  return { w, h, min: Math.min(w, h) };
}

/** Clamp pan so the mask stays fully inside the transformed image */
function clampOffset(
  offset: { x: number; y: number },
  scale: number,
  rotationDeg: number,
  imgW: number,
  imgH: number,
  maskHalf: number,
) {
  const t = rad(rotationDeg);
  const cos = Math.cos(t);
  const sin = Math.sin(t);

  // Transform offset to image-aligned frame: u = R(-θ) * offset
  const uX = cos * offset.x + sin * offset.y;
  const uY = -sin * offset.x + cos * offset.y;

  // Bounds in that frame: image half-size in screen px minus mask radius
  const bx = Math.max(0, (scale * imgW) / 2 - maskHalf);
  const by = Math.max(0, (scale * imgH) / 2 - maskHalf);

  const clampedUX = Math.max(-bx, Math.min(bx, uX));
  const clampedUY = Math.max(-by, Math.min(by, uY));

  // Rotate back to screen frame
  return {
    x: cos * clampedUX - sin * clampedUY,
    y: sin * clampedUX + cos * clampedUY,
  };
}

const ImageCropper = React.forwardRef<ImageCropperHandle, ImageCropperProps>(
  (
    {
      file,
      src,
      outputSize = 512,
      mask = 'circle',
      showToolbar = true,
      className,
      initialScale,
      initialRotation,
    },
    ref,
  ) => {
    const [objectUrl, setObjectUrl] = React.useState<string | null>(null);
    React.useEffect(() => {
      if (file) {
        const url = URL.createObjectURL(file);
        setObjectUrl(url);
        return () => URL.revokeObjectURL(url);
      }
      setObjectUrl(src ?? null);
    }, [file, src]);

    const img = useImage(objectUrl);
    const stageRef = React.useRef<HTMLDivElement>(null);

    // live stage metrics
    const [stageSize, setStageSize] = React.useState({ w: 0, h: 0, min: 0 });
    React.useEffect(() => {
      if (!stageRef.current) return;
      const ro = new ResizeObserver(() => {
        setStageSize(measureStage(stageRef.current));
      });
      ro.observe(stageRef.current);
      return () => ro.disconnect();
    }, []);

    const [scale, _setScale] = React.useState(initialScale ?? 1);
    const [rotation, setRotation] = React.useState(initialRotation ?? 0);
    const [offset, _setOffset] = React.useState({ x: 0, y: 0 });

    // Mask radius/half-edge (in screen px), computed to be MAX possible that
    // still fits within the visible (fit) image and stage.
    const [maskHalf, _setMaskHalf] = React.useState(120);

    // cache for min-scale (zoom-out clamp)
    const minScaleRef = React.useRef(0.1);

    /** Compute "contain" scale for the image → fills width or height of stage (no cropping) */
    const containScale = React.useMemo(() => {
      if (!img || !stageSize.w || !stageSize.h) return 1;
      return Math.min(stageSize.w / img.width, stageSize.h / img.height);
    }, [img, stageSize.w, stageSize.h]);

    /** Recompute the maximum mask radius that fits both stage & the fit image */
    const recomputeMaskHalf = React.useCallback(() => {
      if (!img || !stageSize.min) return;

      // Limited by stage (add small padding so ring doesn’t touch edges)
      const stageLimit = stageSize.min / 2 - STAGE_EDGE_PADDING;

      // Limited by FIT image footprint (at containScale)
      // At fit, the smallest image dimension in screen px is containScale * min(imgW, imgH)
      const imgFitHalf = (containScale * Math.min(img.width, img.height)) / 2;

      // Subtract ring thickness so the bright ring never exceeds the image edge
      const imageLimit = Math.max(16, imgFitHalf - RING_THICKNESS);

      _setMaskHalf(Math.max(16, Math.min(stageLimit, imageLimit)));
    }, [containScale, img, stageSize.min]);

    /** Update minScale so the mask is always fully covered */
    const recomputeMinScale = React.useCallback(
      (nextMaskHalf: number) => {
        if (!img) return;
        // s * (min(imgW, imgH)/2) >= maskHalf  ⇒  s >= 2*maskHalf / min(imgW,imgH)
        const sMin = (2 * nextMaskHalf) / Math.min(img.width, img.height);
        minScaleRef.current = Math.max(0.1, sMin);
      },
      [img],
    );

    /** Centralized setters that clamp by current constraints */
    const setScaleClamped = React.useCallback(
      (next: number) => {
        if (!img) {
          _setScale(next);
          return;
        }
        const s = Math.min(MAX_SCALE, Math.max(minScaleRef.current, next));
        _setScale(s);
        // keep pan valid
        _setOffset((o) =>
          clampOffset(o, s, rotation, img.width, img.height, maskHalf),
        );
      },
      [img, maskHalf, rotation],
    );

    const setOffsetClamped = React.useCallback(
      (next: { x: number; y: number }) => {
        if (!img) {
          _setOffset(next);
          return;
        }
        _setOffset(
          clampOffset(next, scale, rotation, img.width, img.height, maskHalf),
        );
      },
      [img, maskHalf, rotation, scale],
    );

    /** Fit behavior: image uses containScale; mask becomes max possible; center aligned */
    const fit = React.useCallback(() => {
      if (!img) return;
      recomputeMaskHalf(); // sets maskHalf based on contain scale and stage
      // defer to next microtask so maskHalf state is fresh before minScale computation
      queueMicrotask(() => {
        // read the *latest* maskHalf (state updates are batched)
        const mh = ((): number => {
          // typescript happy read of latest via DOM measure again:
          return Math.max(
            16,
            Math.min(
              stageSize.min / 2 - STAGE_EDGE_PADDING,
              (containScale * Math.min(img.width, img.height)) / 2 -
                RING_THICKNESS,
            ),
          );
        })();
        recomputeMinScale(mh);
        _setScale(containScale); // visually: full width/height
        _setOffset({ x: 0, y: 0 }); // centered
        setRotation(0);
        _setMaskHalf(mh); // ensure mask half is exactly what we derived
      });
    }, [
      containScale,
      img,
      recomputeMaskHalf,
      recomputeMinScale,
      stageSize.min,
    ]);

    // Initial + whenever img/stage ready
    React.useEffect(() => {
      if (img && stageSize.min > 0) {
        fit();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [img, stageSize.min]);

    // If rotation changes, ensure scale/offset still legal
    React.useEffect(() => {
      if (!img) return;
      // recompute minScale for existing mask
      recomputeMinScale(maskHalf);
      setScaleClamped(scale);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [rotation]);

    // If stage size changes (responsive), recompute mask & fit footprint conservatively
    React.useEffect(() => {
      if (!img || !stageSize.min) return;
      // keep current zoom level if possible, but mask must not exceed new limits
      const stageLimit = stageSize.min / 2 - STAGE_EDGE_PADDING;
      const imageLimit =
        (containScale * Math.min(img.width, img.height)) / 2 - RING_THICKNESS;
      const newMaskHalf = Math.max(16, Math.min(stageLimit, imageLimit));
      _setMaskHalf(newMaskHalf);
      recomputeMinScale(newMaskHalf);
      setScaleClamped(scale);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stageSize.w, stageSize.h, containScale]);

    // Drag / zoom
    const dragging = React.useRef(false);
    const last = React.useRef({ x: 0, y: 0 });

    const onPointerDown: React.PointerEventHandler<HTMLDivElement> = (e) => {
      dragging.current = true;
      last.current = { x: e.clientX, y: e.clientY };
      (e.target as Element).setPointerCapture?.(e.pointerId);
    };
    const onPointerMove: React.PointerEventHandler<HTMLDivElement> = (e) => {
      if (!dragging.current) return;
      const dx = e.clientX - last.current.x;
      const dy = e.clientY - last.current.y;
      last.current = { x: e.clientX, y: e.clientY };
      setOffsetClamped({ x: offset.x + dx, y: offset.y + dy });
    };
    const onPointerUp: React.PointerEventHandler<HTMLDivElement> = (e) => {
      dragging.current = false;
      (e.target as Element).releasePointerCapture?.(e.pointerId);
    };
    const onWheel: React.WheelEventHandler<HTMLDivElement> = (e) => {
      e.preventDefault();
      const next = e.deltaY < 0 ? scale * 1.06 : scale / 1.06;
      setScaleClamped(next);
    };

    /** Export using the same transform order as DOM (translate → rotate → scale) */
    const doExport = React.useCallback(
      async (args?: {
        fileName?: string;
        mimeType?: 'image/png' | 'image/jpeg';
        quality?: number;
      }) => {
        if (!img) throw new Error('No image loaded');
        const {
          fileName = 'image',
          mimeType = 'image/png',
          quality = 0.95,
        } = args || {};

        const canvas = document.createElement('canvas');
        canvas.width = outputSize;
        canvas.height = outputSize;
        const ctx = canvas.getContext('2d')!;
        ctx.clearRect(0, 0, outputSize, outputSize);

        // The mask radius in the export canvas
        const exportMaskHalf =
          outputSize / 2 - (mask === 'circle' ? RING_THICKNESS : 0);

        // 🔑 Normalize stage-space pan/zoom to canvas-space pan/zoom
        // ratio = (canvas-mask-radius) / (stage-mask-radius)
        const ratio = exportMaskHalf / maskHalf;

        // Clip to mask
        ctx.save();
        if (mask === 'circle') {
          const r = exportMaskHalf;
          ctx.beginPath();
          ctx.arc(outputSize / 2, outputSize / 2, r, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();
        }

        // Apply transformed draw so it matches on-screen:
        // (scale & pan are multiplied by the ratio)
        ctx.translate(
          outputSize / 2 + offset.x * ratio,
          outputSize / 2 + offset.y * ratio,
        );
        ctx.rotate(rad(rotation));
        ctx.scale(scale * ratio, scale * ratio);
        ctx.drawImage(img, -img.width / 2, -img.height / 2);
        ctx.restore();

        const blob: Blob = await new Promise((res) =>
          canvas.toBlob((b) => res(b as Blob), mimeType, quality),
        );
        const ext = mimeType === 'image/png' ? 'png' : 'jpg';
        return new File([blob], `${fileName}.${ext}`, { type: mimeType });
      },
      [img, mask, maskHalf, offset.x, offset.y, outputSize, rotation, scale],
    );

    React.useImperativeHandle(ref, () => ({ export: doExport, fit }), [
      doExport,
      fit,
    ]);

    const maskDiameter = maskHalf * 2;

    return (
      <div className={cn('flex w-full flex-col', className)}>
        {/* Stage container: themed background fills any empty area */}
        <div className="relative mx-5 my-6 overflow-hidden rounded-md bg-neutral-200/60 dark:bg-neutral-900">
          <div
            ref={stageRef}
            className={cn(
              'relative mx-3 my-3 flex h-[56vh] items-center justify-center overflow-hidden rounded-md sm:h-[60vh]',
              'cursor-grab active:cursor-grabbing',
            )}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onWheel={onWheel}>
            {/* Transformed image (translate → rotate → scale) */}
            <div
              className="will-change-transform"
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg) scale(${scale})`,
                transformOrigin: 'center center',
              }}>
              {img ? (
                <img
                  src={objectUrl ?? ''}
                  alt=""
                  draggable={false}
                  className="pointer-events-none max-w-none select-none"
                  // NOTE: we manage size via transforms; image acts as raw pixels
                />
              ) : null}
            </div>

            {/* Mask ring */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {mask === 'circle' ? (
                <div
                  className="relative z-10 rounded-full ring-2 ring-white/90 dark:ring-white"
                  style={{ width: maskDiameter, height: maskDiameter }}>
                  <div className="absolute inset-0 rounded-full ring-2 ring-white/40 dark:ring-white/40" />
                </div>
              ) : (
                <div
                  className="relative z-10 ring-2 ring-white/90 dark:ring-white"
                  style={{ width: maskDiameter, height: maskDiameter }}
                />
              )}
            </div>

            {/* Dimming overlay with a punched circular/square window */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: 'rgba(0,0,0,0.45)', // darken outside
                WebkitMask:
                  mask === 'circle'
                    ? `radial-gradient(circle at center, transparent ${maskHalf}px, black ${maskHalf + 1}px)`
                    : `radial-gradient(100% 100% at center, transparent ${maskHalf}px, black ${maskHalf + 1}px)`,
                mask:
                  mask === 'circle'
                    ? `radial-gradient(circle at center, transparent ${maskHalf}px, black ${maskHalf + 1}px)`
                    : `radial-gradient(100% 100% at center, transparent ${maskHalf}px, black ${maskHalf + 1}px)`,
              }}
            />
          </div>
        </div>

        {showToolbar && (
          <div className="mb-4 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => setScaleClamped(scale * 1.12)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-neutral-800 text-white hover:opacity-90 dark:bg-neutral-700"
              aria-label="Zoom in">
              <ZoomIn className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setScaleClamped(scale / 1.12)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-neutral-800 text-white hover:opacity-90 dark:bg-neutral-700"
              aria-label="Zoom out">
              <ZoomOut className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={fit}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-neutral-800 text-white hover:opacity-90 dark:bg-neutral-700"
              aria-label="Fit to screen">
              <Maximize2 className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setRotation((r) => (r + 90) % 360)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-neutral-800 text-white hover:opacity-90 dark:bg-neutral-700"
              aria-label="Rotate">
              <RotateCcw className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    );
  },
);

ImageCropper.displayName = 'ImageCropper';
export default ImageCropper;

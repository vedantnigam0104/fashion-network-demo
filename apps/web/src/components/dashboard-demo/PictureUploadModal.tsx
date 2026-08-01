'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

export default function PictureUploadModal({
  title,
  aspect = 'square',
  onClose,
  onApply,
}: {
  title: string;
  aspect?: 'square' | 'wide';
  onClose: () => void;
  onApply: (url: string) => void;
}) {
  const [file, setFile] = useState<{ url: string } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  const handleFile = (files: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    setFile({ url: URL.createObjectURL(f) });
  };

  const handleApply = () => {
    if (!file) return;
    onApply(file.url);
    toast(`${title} updated`);
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{file ? 'Adjust Photo' : `Upload ${title}`}</h2>
          <button type="button" onClick={onClose}><X className="h-5 w-5 text-neutral-400" /></button>
        </div>

        {!file ? (
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-neutral-300 py-16 text-neutral-400 hover:border-[#D4AF37] hover:text-[#a8862a]">
            <span className="text-sm font-medium">Upload Photo</span>
            <span className="text-xs">or drag and drop here to upload</span>
            <input type="file" accept="image/*" hidden onChange={(e) => handleFile(e.target.files)} />
          </label>
        ) : (
          <>
            <div className={`mx-auto overflow-hidden rounded-2xl bg-neutral-900 ${aspect === 'square' ? 'aspect-square w-56' : 'aspect-[16/6] w-full'}`}>
              <img
                src={file.url}
                alt=""
                className="h-full w-full object-cover transition-transform"
                style={{ transform: `scale(${zoom}) rotate(${rotation}deg)` }}
              />
            </div>
            <div className="mt-4 flex items-center justify-center gap-4">
              <button type="button" onClick={() => setZoom((z) => Math.max(1, z - 0.1))} aria-label="Zoom out" className="rounded-full border border-neutral-300 p-2 hover:border-neutral-900">
                <ZoomOut size={16} />
              </button>
              <button type="button" onClick={() => setZoom((z) => Math.min(2.5, z + 0.1))} aria-label="Zoom in" className="rounded-full border border-neutral-300 p-2 hover:border-neutral-900">
                <ZoomIn size={16} />
              </button>
              <button type="button" onClick={() => setRotation((r) => r - 90)} aria-label="Rotate" className="rounded-full border border-neutral-300 p-2 hover:border-neutral-900">
                <RotateCcw size={16} />
              </button>
            </div>
          </>
        )}

        <div className="mt-6 flex justify-between border-t border-neutral-100 pt-4">
          <button type="button" onClick={onClose} className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium">Cancel</button>
          {file && (
            <button type="button" onClick={handleApply} className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030]">
              Apply
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

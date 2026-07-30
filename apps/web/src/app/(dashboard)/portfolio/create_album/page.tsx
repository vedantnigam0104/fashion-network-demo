'use client';

/**
 * Add Project -- fully converted to local mock data, no backend upload
 * calls. Images are shown via local object URLs (not persisted beyond
 * the session, since there's no real storage), matching the "works
 * entirely on the frontend" requirement.
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Image from 'next/image';
import { ImagePlus, X } from 'lucide-react';

interface LocalImage {
  id: string;
  url: string;
}

export default function CreatePortfolio() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<LocalImage[]>([]);
  const [publishing, setPublishing] = useState(false);

  const handleSelectFiles = (files: FileList | null) => {
    if (!files) return;
    const next = Array.from(files)
      .slice(0, 6 - images.length)
      .map((f) => ({ id: `${Date.now()}-${f.name}`, url: URL.createObjectURL(f) }));
    setImages((prev) => [...prev, ...next]);
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((i) => i.id !== id));
  };

  const handlePublish = async () => {
    if (!title.trim() || images.length === 0) {
      toast('Add a title and at least one image.');
      return;
    }
    setPublishing(true);
    await new Promise((r) => setTimeout(r, 600));
    setPublishing(false);
    toast('Project published to your portfolio');
    router.push('/profile');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 text-neutral-900 dark:text-neutral-100 md:px-0">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight md:text-4xl">
        Add Project
      </h1>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Project Title
        </label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Spring Editorial Series"
          className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800"
        />

        <label className="mb-1 mt-4 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Description
        </label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell people about this project..."
          className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800"
        />

        <label className="mb-1 mt-4 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Photos ({images.length}/6)
        </label>
        <div className="flex flex-wrap gap-3">
          {images.map((img) => (
            <div key={img.id} className="relative h-24 w-24 overflow-hidden rounded-xl bg-neutral-100">
              <Image src={img.url} alt="" fill className="object-cover" />
              <button
                type="button"
                onClick={() => removeImage(img.id)}
                className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white">
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
          {images.length < 6 && (
            <label className="flex h-24 w-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-neutral-300 text-neutral-400 hover:border-[#D4AF37] hover:text-[#a8862a]">
              <ImagePlus className="h-5 w-5" />
              <span className="text-xs">Add</span>
              <input
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={(e) => handleSelectFiles(e.target.files)}
              />
            </label>
          )}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium dark:border-neutral-700">
            Cancel
          </button>
          <button
            type="button"
            onClick={handlePublish}
            disabled={publishing}
            className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-[#c4a030] disabled:opacity-60">
            {publishing ? 'Publishing…' : 'Publish Project'}
          </button>
        </div>
      </div>
    </div>
  );
}

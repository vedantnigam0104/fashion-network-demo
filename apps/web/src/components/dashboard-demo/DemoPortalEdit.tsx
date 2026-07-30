'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';
import { Camera, X } from 'lucide-react';
import { businessPortalService, type BusinessPortal } from '@/src/services/businessPortalService';

const EMPTY: BusinessPortal = {
  id: '',
  name: '',
  tagline: '',
  logo: '/images/business/portal-thumbnail.jpg',
  cover: '/images/business/portal-thumbnail.jpg',
  category: '',
  description: '',
  location: '',
  email: '',
  phone: '',
  website: '',
  status: 'DRAFT',
  gallery: [],
  rating: 0,
  reviewCount: 0,
};

export default function DemoPortalEdit() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const businessId = searchParams.get('businessId');

  const [form, setForm] = useState<BusinessPortal>(EMPTY);
  const [loading, setLoading] = useState(Boolean(businessId));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!businessId) return;
    businessPortalService.getPortalById(businessId).then((p) => {
      if (p) setForm(p);
      setLoading(false);
    });
  }, [businessId]);

  const set = <K extends keyof BusinessPortal>(key: K, value: BusinessPortal[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleGalleryUpload = (files: FileList | null) => {
    if (!files) return;
    const urls = Array.from(files).map((f) => URL.createObjectURL(f));
    setForm((prev) => ({ ...prev, gallery: [...prev.gallery, ...urls].slice(0, 6) }));
  };

  const handleSave = async (status: 'PUBLISH' | 'DRAFT') => {
    if (!form.name.trim()) {
      toast('Portal name is required.');
      return;
    }
    setSaving(true);
    const toSave: BusinessPortal = {
      ...form,
      id: form.id || `local-${Date.now()}`,
      status,
    };
    await businessPortalService.savePortal(toSave);
    setSaving(false);
    toast(status === 'PUBLISH' ? 'Portal published' : 'Draft saved');
    router.push(status === 'PUBLISH' ? '/portals/published-portals' : '/portals/draft-portals');
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl animate-pulse px-4 py-8">
        <div className="h-64 rounded-2xl bg-neutral-100" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 text-neutral-900 dark:text-neutral-100 md:px-0">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight md:text-4xl">
        {businessId ? 'Edit Business Portal' : 'Create Business Portal'}
      </h1>

      <div className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">Portal Name *</label>
          <input
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
            className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">Tagline</label>
          <input
            value={form.tagline}
            onChange={(e) => set('tagline', e.target.value)}
            className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">Category</label>
            <input
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
              className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">Location</label>
            <input
              value={form.location}
              onChange={(e) => set('location', e.target.value)}
              className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">Description</label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800"
          />
        </div>

        {/* Contact details */}
        <div className="border-t border-neutral-100 pt-4 dark:border-neutral-800">
          <h2 className="mb-3 text-sm font-semibold">Contact Details</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: 'Email', key: 'email' as const },
              { label: 'Phone', key: 'phone' as const },
              { label: 'Website', key: 'website' as const },
            ].map((f) => (
              <div key={f.key}>
                <label className="mb-1 block text-xs font-medium text-neutral-700 dark:text-neutral-300">{f.label}</label>
                <input
                  value={form[f.key]}
                  onChange={(e) => set(f.key, e.target.value)}
                  className="w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#D4AF37] dark:border-neutral-700 dark:bg-neutral-800"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="border-t border-neutral-100 pt-4 dark:border-neutral-800">
          <h2 className="mb-3 text-sm font-semibold">Gallery ({form.gallery.length}/6)</h2>
          <div className="flex flex-wrap gap-3">
            {form.gallery.map((img, i) => (
              <div key={i} className="relative h-20 w-20 overflow-hidden rounded-xl bg-neutral-100">
                <Image src={img} alt="" fill className="object-cover" />
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, gallery: prev.gallery.filter((_, idx) => idx !== i) }))}
                  className="absolute right-1 top-1 rounded-full bg-black/60 p-0.5 text-white">
                  <X size={11} />
                </button>
              </div>
            ))}
            {form.gallery.length < 6 && (
              <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-neutral-300 text-neutral-400 hover:border-[#D4AF37] hover:text-[#a8862a]">
                <Camera size={18} />
                <span className="text-[10px]">Add</span>
                <input type="file" accept="image/*" multiple hidden onChange={(e) => handleGalleryUpload(e.target.files)} />
              </label>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-3 border-t border-neutral-100 pt-4 dark:border-neutral-800">
          <button
            type="button"
            onClick={() => handleSave('DRAFT')}
            disabled={saving}
            className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium transition-colors hover:border-neutral-900 dark:border-neutral-700 dark:hover:border-neutral-400">
            Save as Draft
          </button>
          <button
            type="button"
            onClick={() => handleSave('PUBLISH')}
            disabled={saving}
            className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] active:scale-[0.97] disabled:opacity-60">
            {saving ? 'Saving…' : 'Publish Portal'}
          </button>
        </div>
      </div>
    </div>
  );
}

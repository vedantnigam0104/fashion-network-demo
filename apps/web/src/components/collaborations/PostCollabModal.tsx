'use client';

/**
 * Rebuilt to match Angular's real user-collabs.component.html, which
 * IS the actual Create/Edit Collab dialog (title literally reads
 * "Create Collab") -- confirmed after actually reading this file,
 * which was missed in the first pass. Matches every real field:
 * Title (80 char max), Production Type, Industry Type + Remote,
 * Country, City & State, Description (800 char max with live count),
 * Tag Roles (max 3), and multi-image upload (max 5, with previews).
 * Also now supports editing an existing collab (pre-filled), matching
 * Angular's reuse of this same dialog for both create and edit.
 */

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { toast } from 'sonner';
import { Plus, X } from 'lucide-react';
import type { CollabItem } from '@/src/services/eventsCollabsNetworkService';

const PRODUCTION_TYPES = ['Editorial Photoshoot', 'Runway Show', 'Print Design', 'Content Creation', 'Music Video'];
const INDUSTRY_TYPES = ['Fashion Design', 'Editorial', 'Social Media', 'Runway', 'Beauty'];
const COUNTRIES = ['United States', 'United Kingdom', 'France', 'Italy', 'Nigeria', 'Japan'];
const TITLE_MAX = 80;
const DESC_MAX = 800;
const MAX_IMAGES = 5;
const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

export default function PostCollabModal({
  editingCollab,
  onClose,
  onSubmit,
}: {
  editingCollab?: CollabItem | null;
  onClose: () => void;
  onSubmit: (collab: CollabItem) => void;
}) {
  const [title, setTitle] = useState(editingCollab?.title ?? '');
  const [type, setType] = useState(editingCollab?.type ?? PRODUCTION_TYPES[0]);
  const [category, setCategory] = useState(editingCollab?.category ?? INDUSTRY_TYPES[0]);
  const [remote, setRemote] = useState(editingCollab?.remote ?? false);
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [location, setLocation] = useState(editingCollab?.location ?? '');
  const [description, setDescription] = useState(editingCollab?.description ?? '');
  const [roles, setRoles] = useState<string[]>(editingCollab?.roles ?? []);
  const [roleInput, setRoleInput] = useState('');
  const [images, setImages] = useState<string[]>(editingCollab?.images ?? (editingCollab?.image ? [editingCollab.image] : []));

  const addRole = () => {
    const v = roleInput.trim();
    if (!v) return;
    if (roles.length >= 3) {
      toast('You can add up to 3 roles.');
      return;
    }
    if (!roles.includes(v)) setRoles((prev) => [...prev, v]);
    setRoleInput('');
  };

  const handleUpload = (files: FileList | null) => {
    if (!files) return;
    const room = MAX_IMAGES - images.length;
    if (room <= 0) {
      toast(`You can upload a maximum of ${MAX_IMAGES} media.`);
      return;
    }
    const next = Array.from(files).slice(0, room).map((f) => URL.createObjectURL(f));
    setImages((prev) => [...prev, ...next]);
  };

  const handleSubmit = () => {
    if (!title.trim() || !description.trim() || !location.trim() || roles.length === 0) {
      toast('Please fill in all required fields.');
      return;
    }
    if (description.length > DESC_MAX) {
      toast('Description exceeds the character limit.');
      return;
    }
    onSubmit({
      id: editingCollab?.id ?? `local-collab-${Date.now()}`,
      title: title.trim(),
      author: editingCollab?.author ?? { id: 'me', name: 'Alex Morgan', avatar: '/images/about-us/about-us-2.jpg' },
      image: images[0] ?? '/images/events/events-banner-image.jpg',
      images: images.length > 0 ? images : ['/images/events/events-banner-image.jpg'],
      type,
      category,
      description: description.trim(),
      roles,
      location: remote ? 'Remote' : `${location}, ${country}`,
      remote,
      status: editingCollab?.status ?? 'PUBLISH',
      postDate: editingCollab?.postDate ?? new Date().toISOString().slice(0, 10),
    });
  };

  // Rendered via a portal straight into document.body -- this modal
  // gets mounted from several places (the navbar's Create menu, the
  // Collabs list, the Collab detail page), and at least one of those
  // (the navbar) has an ancestor with backdrop-filter (backdrop-blur),
  // which creates a new containing block for position:fixed children.
  // Without the portal, "fixed inset-0" was being measured against
  // that small header box instead of the actual viewport -- the modal
  // looked off-center and didn't properly overlay the page underneath.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{editingCollab ? 'Edit Collab' : 'Create Collab'}</h2>
          <button type="button" onClick={onClose}><X className="h-5 w-5 text-neutral-400" /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Collaboration Project Title *</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value.slice(0, TITLE_MAX))}
              placeholder="Ex: Looking for a model and make artist for an editorial photoshoot"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-neutral-400">Maximum {TITLE_MAX} characters ({title.length}/{TITLE_MAX})</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">Production Type *</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className={inputClass}>
                {PRODUCTION_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">Industry Type *</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
                {INDUSTRY_TYPES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <label className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-600">
                <input type="checkbox" checked={remote} onChange={(e) => setRemote(e.target.checked)} /> Remote
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">Country *</label>
              <select value={country} onChange={(e) => setCountry(e.target.value)} disabled={remote} className={inputClass}>
                {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">City & State *</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} disabled={remote} placeholder="Ex: Chicago, Illinois" className={inputClass} />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Description *</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value.slice(0, DESC_MAX))}
              placeholder="I'm looking for 5 models, hair and makeup artist for an editorial photo shoot"
              className={inputClass}
            />
            <p className={`mt-1 text-xs ${description.length > DESC_MAX ? 'text-red-500' : 'text-neutral-400'}`}>{description.length}/{DESC_MAX} characters</p>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Tag Roles * <span className="font-normal text-neutral-400">(up to 3 roles)</span></label>
            <div className="flex gap-2">
              <input value={roleInput} onChange={(e) => setRoleInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addRole())} placeholder="e.g. Photographer" className={inputClass} />
              <button type="button" onClick={addRole} className="rounded-full border border-neutral-300 px-4 text-sm"><Plus size={14} /></button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {roles.map((r) => (
                <span key={r} className="flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs">{r}
                  <button type="button" onClick={() => setRoles((prev) => prev.filter((x) => x !== r))}><X size={12} /></button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">Upload Photo</label>
            <p className="mb-2 text-xs text-neutral-400">Upload a photo, banner or flyer to showcase your project (up to {MAX_IMAGES} photos)</p>
            <div className="flex flex-wrap gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative h-16 w-16 overflow-hidden rounded-xl bg-neutral-100">
                  <img src={img} alt="" className="h-full w-full object-cover" />
                  <button type="button" onClick={() => setImages((prev) => prev.filter((_, idx) => idx !== i))} className="absolute right-1 top-1 rounded-full bg-black/60 p-0.5 text-white"><X size={11} /></button>
                </div>
              ))}
              {images.length < MAX_IMAGES && (
                <label className="flex h-16 w-16 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-neutral-300 text-neutral-400 hover:border-[#D4AF37] hover:text-[#a8862a]">
                  <Plus size={16} /><span className="text-[10px]">Upload</span>
                  <input type="file" accept="image/*" multiple hidden onChange={(e) => handleUpload(e.target.files)} />
                </label>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-between border-t border-neutral-100 pt-4">
          <button type="button" onClick={onClose} className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium">Cancel</button>
          <button type="button" onClick={handleSubmit} className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030]">
            {editingCollab ? 'Save' : 'Post'}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
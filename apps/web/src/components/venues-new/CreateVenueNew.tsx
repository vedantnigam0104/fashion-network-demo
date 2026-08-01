'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Camera, X } from 'lucide-react';
import { savePublishedVenue } from '@/src/services/venueCastingService';
const VENUE_TYPES = ['Rooftop', 'Studio', 'Loft', 'Gallery', 'Warehouse', 'Banquet Hall'];
const CAPACITY_TYPES = ['Standing', 'Seated Dining', 'Theatre Style'];

const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result as string);

    reader.onerror = reject;

    reader.readAsDataURL(file);
  });

export default function CreateVenueNew() {
  const router = useRouter();
  const [publishing, setPublishing] = useState(false);

  const [venueName, setVenueName] = useState('');
  const [venueType, setVenueType] = useState(VENUE_TYPES[0]);
  const [address, setAddress] = useState('');
  const [website, setWebsite] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [yearsInBusiness, setYearsInBusiness] = useState('');
  const [guestsCapacity, setGuestsCapacity] = useState('');
  const [aboutVenue, setAboutVenue] = useState('');
  const [facebookUrl, setFacebookUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [pinterestUrl, setPinterestUrl] = useState('');
  const [capacityBreakdown, setCapacityBreakdown] = useState<Record<string, string>>({});
  const [images, setImages] = useState<{ id: string; url: string }[]>([]);

  const handleUpload = async (files: FileList | null) => {
  if (!files) return;

  const selectedFiles = Array.from(files).slice(
    0,
    6 - images.length,
  );

  const uploadedImages = await Promise.all(
    selectedFiles.map(async (file) => ({
      id: `${Date.now()}-${file.name}`,
      url: await fileToBase64(file),
    })),
  );

  setImages((prev) => [...prev, ...uploadedImages]);
};

  const handlePublish = async () => {
  if (!venueName.trim() || !address.trim() || !priceMin || !priceMax) {
    toast('Please fill in the required fields.');
    return;
  }

  setPublishing(true);

  await new Promise((r) => setTimeout(r, 700));

  const newVenue = {
  id: Date.now().toString(),

  // Basic Info
  name: venueName,
  type: venueType,

  image:
    images[0]?.url ||
    '/assets/images/demo/venues/venue-1.jpg',

  cover:
    images[0]?.url ||
    '/assets/images/demo/venues/venue-1.jpg',

  gallery:
    images.length > 0
      ? images.map((img) => img.url)
      : [
          '/assets/images/demo/venues/venue-1.jpg',
        ],

  city: address.split(',').pop()?.trim() || '',

  location: address,

  description:
    aboutVenue || 'No description available.',

  // Pricing
  pricePerDay: Number(priceMin) || 0,

  priceRangeLabel: `₹${priceMin} - ₹${priceMax}`,

  // Capacity
  capacity: Number(guestsCapacity) || 0,

  capacities: [
    {
      label: 'Standing',
      value:
        capacityBreakdown['Standing'] || '0',
      icon: 'users',
    },
    {
      label: 'Seated Dining',
      value:
        capacityBreakdown['Seated Dining'] || '0',
      icon: 'chair',
    },
    {
      label: 'Theatre Style',
      value:
        capacityBreakdown['Theatre Style'] || '0',
      icon: 'layout',
    },
  ],

  // Business
  years: Number(yearsInBusiness) || 0,

  website,

  teamSize: Number(guestsCapacity) || 0,

  // Ratings
  rating: 5,

  reviewCount: 0,

  verified: true,

  featured: false,

  // Lists
  amenities: [],

  featuresList: [],

  reviews: [],
};

  savePublishedVenue(newVenue);

  setPublishing(false);

  toast('Venue published successfully');

  router.push('/venues');
};
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Add Venue Details</h1>

      <div className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-6">
        <Field label="Venue Name *"><input value={venueName} onChange={(e) => setVenueName(e.target.value)} className={inputClass} /></Field>
        <Field label="Venue Type *">
          <select value={venueType} onChange={(e) => setVenueType(e.target.value)} className={inputClass}>
            {VENUE_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Venue Address *"><input value={address} onChange={(e) => setAddress(e.target.value)} className={inputClass} placeholder="Street, city, country" /></Field>
        <Field label="Venue Website"><input value={website} onChange={(e) => setWebsite(e.target.value)} className={inputClass} placeholder="https://" /></Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Minimum Price *"><input type="number" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} className={inputClass} /></Field>
          <Field label="Maximum Price *"><input type="number" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} className={inputClass} /></Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Years in Business"><input type="number" value={yearsInBusiness} onChange={(e) => setYearsInBusiness(e.target.value)} className={inputClass} /></Field>
          <Field label="Guests Capacity"><input type="number" value={guestsCapacity} onChange={(e) => setGuestsCapacity(e.target.value)} className={inputClass} /></Field>
        </div>

        <Field label="Attach Files (Images, Videos, Audio, Document)">
          <div className="flex flex-wrap gap-3">
            {images.map((img) => (
              <div key={img.id} className="relative h-20 w-20 overflow-hidden rounded-xl bg-neutral-100">
                <img src={img.url} alt="" className="h-full w-full object-cover" />
                <button type="button" onClick={() => setImages((prev) => prev.filter((i) => i.id !== img.id))} className="absolute right-1 top-1 rounded-full bg-black/60 p-0.5 text-white"><X size={11} /></button>
              </div>
            ))}
            {images.length < 6 && (
              <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-neutral-300 text-neutral-400 hover:border-[#D4AF37] hover:text-[#a8862a]">
                <Camera size={18} /><span className="text-[10px]">Add</span>
                <input type="file" accept="image/*" multiple hidden onChange={(e) => handleUpload(e.target.files)} />
              </label>
            )}
          </div>
        </Field>

        <div className="border-t border-neutral-100 pt-5">
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">About Venue</h3>
          <textarea rows={5} value={aboutVenue} onChange={(e) => setAboutVenue(e.target.value)} className={inputClass} placeholder="Tell people about this space..." />
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-neutral-100 pt-5 sm:grid-cols-3">
          <Field label="Facebook"><input value={facebookUrl} onChange={(e) => setFacebookUrl(e.target.value)} className={inputClass} /></Field>
          <Field label="Instagram"><input value={instagramUrl} onChange={(e) => setInstagramUrl(e.target.value)} className={inputClass} /></Field>
          <Field label="Pinterest"><input value={pinterestUrl} onChange={(e) => setPinterestUrl(e.target.value)} className={inputClass} /></Field>
        </div>

        <div className="border-t border-neutral-100 pt-5">
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">Guests Capacity</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {CAPACITY_TYPES.map((type) => (
              <Field key={type} label={`${type} Capacity`}>
                <input type="number" value={capacityBreakdown[type] ?? ''} onChange={(e) => setCapacityBreakdown((p) => ({ ...p, [type]: e.target.value }))} className={inputClass} />
              </Field>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-neutral-100 pt-5">
          <button type="button" onClick={() => router.back()} className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium transition-colors hover:border-neutral-900">Cancel</button>
          <button type="button" onClick={handlePublish} disabled={publishing}
            className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] disabled:opacity-60 disabled:hover:scale-100">
            {publishing ? 'Publishing…' : 'Publish Venue'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-neutral-700">{label}</label>
      {children}
    </div>
  );
}

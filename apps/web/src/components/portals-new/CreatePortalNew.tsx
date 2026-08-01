'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Camera } from 'lucide-react';
import { businessPortalService, type BusinessPortal } from '@/src/services/businessPortalService';

const PORTAL_TYPES = ['Vendor', 'Venue', 'Agency', 'Brand'];
const COMPANY_SIZES = ['1-10', '11-50', '51-200', '200+'];
const INDUSTRY_OPTIONS = ['Photography', 'Fashion', 'Tailoring', 'Alterations', 'Styling', 'Beauty', 'Events'];
const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

export default function CreatePortalNew() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [existingId, setExistingId] = useState<string | null>(null);

  const [portalType, setPortalType] = useState(PORTAL_TYPES[0]);
  const [companyName, setCompanyName] = useState('');
  const [companyTagline, setCompanyTagline] = useState('');
  const [companyUrl, setCompanyUrl] = useState('');
  const [yearFounded, setYearFounded] = useState('');
  const [companySize, setCompanySize] = useState(COMPANY_SIZES[0]);
  const [industries, setIndustries] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [logo, setLogo] = useState('/images/business/portal-thumbnail.jpg');

  useEffect(() => {
    // Editing an existing portal loads it; creating starts blank.
    businessPortalService.getPortals().then((all) => {
      const owned = all.find((p) => p.businessOwner);
      if (owned && typeof window !== 'undefined' && window.location.pathname.includes('edit')) {
        setExistingId(owned.id);
        setPortalType(owned.portalType);
        setCompanyName(owned.companyName);
        setCompanyTagline(owned.companyTagline);
        setCompanyUrl(owned.companyUrl);
        setYearFounded(owned.yearFounded);
        setCompanySize(owned.companySize);
        setIndustries(owned.industries);
        setEmail(owned.email);
        setPhoneNumber(owned.phoneNumber);
        setBusinessAddress(owned.businessAddress);
        setCountry(owned.country);
        setState(owned.state);
        setCity(owned.city);
        setZipCode(owned.zipCode);
        setLogo(owned.logo);
      }
      setLoading(false);
    });
  }, []);

  const toggleIndustry = (i: string) => setIndustries((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  const handleLogoUpload = (files: FileList | null) => {
    const f = files?.[0];
    if (f) setLogo(URL.createObjectURL(f));
  };

  const handleSave = async () => {
    if (!companyName.trim() || !email.trim()) {
      toast('Please fill in the required fields.');
      return;
    }
    setSaving(true);
    const portal: BusinessPortal = {
      id: existingId ?? `local-portal-${Date.now()}`,
      companyName,
      companyTagline,
      companyUrl: companyUrl || companyName.toLowerCase().replace(/\s+/g, ''),
      logo,
      cover: logo,
      portalType,
      yearFounded,
      companySize,
      industries,
      skills: [],
      companyDesc: companyTagline,
      email,
      phoneNumber,
      website: '',
      businessAddress,
      country,
      state,
      city,
      zipCode,
      status: 'PUBLISH',
      gallery: [logo],
      rating: 0,
      reviewCount: 0,
      businessOwner: true,
    };
    await businessPortalService.savePortal(portal);
    setSaving(false);
    toast(existingId ? 'Business Portal updated' : 'Business Portal created');
    router.push('/portals/published-portals');
  };

  if (loading) return <div className="mx-auto max-w-2xl animate-pulse px-4 py-10"><div className="h-64 rounded-2xl bg-neutral-100" /></div>;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
        {existingId ? 'Edit' : 'Create'} your Business Portal
      </h1>

      <div className="space-y-6 rounded-2xl border border-neutral-200 bg-white p-6">
        <div>
          <h3 className="mb-2 text-sm font-semibold text-neutral-900">Business Portal Type</h3>
          <div className="flex flex-wrap gap-2">
            {PORTAL_TYPES.map((t) => (
              <button key={t} type="button" onClick={() => setPortalType(t)}
                className={`rounded-full border px-4 py-2 text-sm ${portalType === t ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-300 text-neutral-600'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-neutral-100 pt-5">
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">Business Info</h3>
          <div className="mb-3 flex items-center gap-3">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
              <img src={logo} alt="" className="h-full w-full object-cover" />
            </div>
            <label className="flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-300 px-4 py-2 text-xs font-medium hover:border-neutral-900">
              <Camera size={14} /> Upload a picture
              <input type="file" accept="image/*" hidden onChange={(e) => handleLogoUpload(e.target.files)} />
            </label>
          </div>
          <div className="space-y-3">
            <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Enter Portal Name" className={inputClass} />
            <textarea value={companyTagline} onChange={(e) => setCompanyTagline(e.target.value)} placeholder="Enter Tagline" rows={2} className={inputClass} />
            <input value={companyUrl} onChange={(e) => setCompanyUrl(e.target.value)} placeholder="Enter Portal URL" className={inputClass} />
          </div>
        </div>

        <div className="border-t border-neutral-100 pt-5">
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">Business Details</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input value={yearFounded} onChange={(e) => setYearFounded(e.target.value)} placeholder="Year Founded" className={inputClass} />
            <select value={companySize} onChange={(e) => setCompanySize(e.target.value)} className={inputClass}>
              {COMPANY_SIZES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="mt-3">
            <p className="mb-1.5 text-xs font-medium text-neutral-700">Industries</p>
            <div className="flex flex-wrap gap-2">
              {INDUSTRY_OPTIONS.map((i) => (
                <button key={i} type="button" onClick={() => toggleIndustry(i)}
                  className={`rounded-full border px-3 py-1.5 text-xs ${industries.includes(i) ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#a8862a]' : 'border-neutral-300 text-neutral-600'}`}>
                  {i}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-100 pt-5">
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">Business Contact Details</h3>
          <div className="space-y-3">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email Address" className={inputClass} />
            <input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="(987) 654-321" className={inputClass} />
            <input value={businessAddress} onChange={(e) => setBusinessAddress(e.target.value)} placeholder="Enter Location Name" className={inputClass} />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" className={inputClass} />
              <input value={state} onChange={(e) => setState(e.target.value)} placeholder="State" className={inputClass} />
              <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className={inputClass} />
              <input value={zipCode} onChange={(e) => setZipCode(e.target.value)} placeholder="Zip Code" className={inputClass} />
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-neutral-100 pt-5">
          <button type="button" onClick={handleSave} disabled={saving}
            className="rounded-full bg-[#D4AF37] px-8 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030] disabled:opacity-60">
            {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowLeft, Share2, Heart, Star } from 'lucide-react';
import { venueService, type Venue } from '@/src/services/venueCastingService';
import { QuickInfo } from '@/src/components/venues/QuickInfo';
import { AboutSection } from '@/src/components/venues/AboutSection';
import { CapacityGrid } from '@/src/components/venues/CapacityGrid';
import Gallery from '@/src/components/venues/Gallery';
import { ReviewCard } from '@/src/components/venues/ReviewCard';
import { VendorForm } from '@/src/components/venues/VendorForm';

export default function VenueDetailNew() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [venue, setVenue] = useState<Venue | null>(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!params?.id) return;
    venueService.getVenueById(params.id).then((v) => {
      setVenue(v);
      setLoading(false);
    });
  }, [params?.id]);

  if (loading) {
    return <div className="mx-auto max-w-5xl animate-pulse px-4 py-10"><div className="h-96 rounded-2xl bg-neutral-100" /></div>;
  }
  if (!venue) {
    return <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-neutral-500">Venue not found.</div>;
  }

  const images = [venue.cover, ...venue.gallery];
  const avgRating = venue.reviews.length
    ? venue.reviews.reduce((sum, r) => sum + r.rating, 0) / venue.reviews.length
    : venue.rating;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-8">
      <button type="button" onClick={() => router.back()} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <Gallery images={images} onOpen={(i) => setLightboxIndex(i)} />

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-[1fr_340px]">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">{venue.name}</h1>
              <p className="text-sm text-neutral-500 capitalize">{venue.type}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => toast('Link copied')} className="flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-600 hover:border-neutral-900">
                <Share2 size={13} /> Share
              </button>
              <button type="button" onClick={() => setSaved((v) => !v)} className="flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-600 hover:border-neutral-900">
                <Heart size={13} className={saved ? 'fill-red-500 text-red-500' : ''} /> Save
              </button>
            </div>
          </div>

          <div className="mt-2 flex items-center gap-2 text-sm text-neutral-500">
            <span className="flex items-center gap-1 font-medium text-neutral-900">
              <Star size={14} className="fill-[#D4AF37] text-[#D4AF37]" /> {avgRating.toFixed(1)}
            </span>
            ({venue.reviewCount} Reviews & Ratings)
          </div>

          <div className="mt-6">
            <QuickInfo
              v={{
                address: venue.location,
                priceRange: venue.priceRangeLabel,
                capacity: venue.capacity,
                years: venue.years,
                website: venue.website,
                teamSize: venue.teamSize,
              }}
            />
          </div>

          <AboutSection v={{ about: venue.description, featuresList: venue.featuresList }} />

          <CapacityGrid v={{ capacities: venue.capacities }} />

          <section className="mt-8">
            <h4 className="mb-1 text-lg font-semibold text-neutral-900">Reviews & Ratings</h4>
            <div className="mb-3 flex items-center gap-2 text-sm text-neutral-500">
              <span className="flex items-center gap-1 font-medium text-neutral-900">
                <Star size={14} className="fill-[#D4AF37] text-[#D4AF37]" /> {avgRating.toFixed(1)}
              </span>
              ({venue.reviewCount} Reviews & Ratings)
            </div>
            <div className="divide-y divide-neutral-100">
              {venue.reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
            </div>
          </section>
        </div>

        <div className="h-fit rounded-2xl border border-neutral-200 p-5">
          <VendorForm />
        </div>
      </div>

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/85 p-4" onClick={() => setLightboxIndex(null)}>
          <img src={images[lightboxIndex]} alt="" className="max-h-[85vh] max-w-3xl rounded-2xl object-contain" />
        </div>
      )}
    </div>
  );
}

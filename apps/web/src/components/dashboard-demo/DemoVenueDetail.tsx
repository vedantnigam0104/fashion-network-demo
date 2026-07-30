'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';
import { ArrowLeft, MapPin, Users, Star, Check, Bookmark, MessageSquare } from 'lucide-react';
import { venueService, type Venue } from '@/src/services/venueCastingService';

export default function DemoVenueDetail() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [venue, setVenue] = useState<Venue | null>(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (!params?.id) return;
    venueService.getVenueById(params.id).then((v) => {
      setVenue(v);
      setLoading(false);
    });
  }, [params?.id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl animate-pulse px-4 py-8">
        <div className="h-96 rounded-2xl bg-neutral-100" />
      </div>
    );
  }

  if (!venue) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 text-sm text-neutral-500">
        Venue not found.
      </div>
    );
  }

  const images = [venue.cover, ...venue.gallery];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back to Venues
      </button>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-100">
            <Image src={images[activeImage]} alt={venue.name} fill className="object-cover" />
          </div>
          <div className="mt-3 flex gap-2">
            {images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImage(i)}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 ${
                  activeImage === i ? 'border-[#D4AF37]' : 'border-transparent'
                }`}>
                <Image src={img} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>

          <div className="mt-6">
            <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">
              {venue.name}
            </h1>
            <div className="mt-1 flex items-center gap-1 text-sm text-neutral-500">
              <MapPin size={14} /> {venue.location}
            </div>
            <div className="mt-3 flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1 font-medium text-neutral-700">
                <Star size={14} className="fill-[#D4AF37] text-[#D4AF37]" />
                {venue.rating} ({venue.reviewCount} reviews)
              </span>
              <span className="flex items-center gap-1 text-neutral-500">
                <Users size={14} /> Up to {venue.capacity} guests
              </span>
            </div>
            <p className="mt-4 text-base leading-relaxed text-neutral-700">
              {venue.description}
            </p>

            <div className="mt-6">
              <h2 className="mb-3 text-sm font-semibold text-neutral-900">Amenities</h2>
              <div className="grid grid-cols-2 gap-2">
                {venue.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 text-sm text-neutral-600">
                    <Check size={14} className="text-[#D4AF37]" /> {a}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Booking card */}
        <div className="h-fit rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="text-2xl font-semibold text-neutral-900">
            ${venue.pricePerDay.toLocaleString()}
            <span className="text-sm font-normal text-neutral-400"> / day</span>
          </div>
          <button
            type="button"
            onClick={() => toast('Booking request sent to the venue.')}
            className="mt-4 w-full rounded-full bg-[#D4AF37] py-3 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.01] hover:bg-[#c4a030] active:scale-[0.98]">
            Request to Book
          </button>
          <button
            type="button"
            onClick={() => setSaved((v) => !v)}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 py-3 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900">
            <Bookmark size={16} className={saved ? 'fill-[#D4AF37] text-[#D4AF37]' : ''} />
            {saved ? 'Saved' : 'Save Venue'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/messenger/messenger-dashboard')}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 py-3 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900">
            <MessageSquare size={16} /> Message Venue
          </button>
        </div>
      </div>
    </div>
  );
}

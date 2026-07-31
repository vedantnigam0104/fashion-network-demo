'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Users, Bookmark, Star } from 'lucide-react';
import { venueService, type Venue } from '@/src/services/venueCastingService';

const VENUE_TYPES = [
  { value: 'rooftop', label: 'Rooftop' },
  { value: 'studio', label: 'Studio' },
  { value: 'loft', label: 'Loft' },
  { value: 'gallery', label: 'Gallery' },
  { value: 'warehouse', label: 'Warehouse' },
];

export default function DemoVenuesList() {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  useEffect(() => {
    venueService.getVenues().then((data) => {
      setVenues(data);
      setLoading(false);
    });
  }, []);

  const filtered = selectedTypes.length
    ? venues.filter((v) => selectedTypes.includes(v.type))
    : venues;

  const toggleType = (t: string) => {
    setSelectedTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="mb-2 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
            Venues
          </h1>
          <p className="max-w-2xl text-base text-neutral-500">
            Book runway halls, studio lofts, showrooms and galleries for your
            next show, shoot, or sample sale.
          </p>
        </div>
        <Link
          href="/venues/create"
          className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.02] hover:bg-[#c4a030]">
          List a Venue
        </Link>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {VENUE_TYPES.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => toggleType(t.value)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              selectedTypes.includes(t.value)
                ? 'bg-neutral-900 text-white'
                : 'border border-neutral-200 text-neutral-600 hover:border-neutral-900'
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-neutral-100" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-neutral-500">
          No venues match these filters.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((venue) => (
            <motion.div
              key={venue.id}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
              <Link href={`/venues/venue-detail/${venue.id}`}>
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                  <Image
                    src={venue.image}
                    alt={venue.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 flex gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/90 px-2.5 py-1 text-xs font-medium capitalize text-neutral-900">
                      {venue.type}
                    </span>
                    {venue.featured && (
                      <span className="inline-flex items-center rounded-full bg-neutral-900 px-2.5 py-1 text-xs font-medium text-white">
                        Featured
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setSaved((prev) => ({ ...prev, [venue.id]: !prev[venue.id] }));
                    }}
                    aria-label="Save venue"
                    className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-neutral-600 backdrop-blur transition-colors hover:bg-white hover:text-neutral-900">
                    <Bookmark
                      size={15}
                      className={saved[venue.id] ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}
                    />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="text-base font-semibold text-neutral-900">{venue.name}</h3>
                  <div className="mt-1 flex items-center gap-1 text-sm text-neutral-500">
                    <MapPin size={13} /> {venue.city}
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-xs text-neutral-500">
                      <Users size={13} /> {venue.capacity} guests
                    </span>
                    <span className="flex items-center gap-1 text-xs font-medium text-neutral-700">
                      <Star size={13} className="fill-[#D4AF37] text-[#D4AF37]" />
                      {venue.rating}
                    </span>
                  </div>
                  <div className="mt-3 text-sm font-semibold text-neutral-900">
                    ${venue.pricePerDay.toLocaleString()}
                    <span className="font-normal text-neutral-400"> / day</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

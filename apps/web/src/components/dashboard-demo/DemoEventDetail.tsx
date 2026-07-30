'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { toast } from 'sonner';
import { ArrowLeft, MapPin, Calendar, Users, Check, PartyPopper } from 'lucide-react';
import { eventService, type EventItem } from '@/src/services/eventsCollabsNetworkService';

const attendeeAvatars = [
  '/images/about-us/about-us-2.jpg',
  '/images/about-us/our-vision-2.jpg',
  '/images/about-us/our-mission-2.jpg',
  '/images/about-us/about-us-2.jpg',
  '/images/about-us/our-mission-2.jpg',
];

export default function DemoEventDetail() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [event, setEvent] = useState<EventItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [rsvped, setRsvped] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    if (!params?.id) return;
    eventService.getEventById(params.id).then((e) => {
      setEvent(e);
      setLoading(false);
    });
  }, [params?.id]);

  const handleRsvp = () => {
    setRsvped(true);
    setCelebrate(true);
    toast('You are registered for this event.');
    setTimeout(() => setCelebrate(false), 1200);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl animate-pulse px-4 py-8">
        <div className="h-64 rounded-2xl bg-neutral-100" />
      </div>
    );
  }

  if (!event) {
    return <div className="mx-auto max-w-3xl px-4 py-10 text-sm text-neutral-500">Event not found.</div>;
  }

  const daysAway = Math.max(0, Math.ceil((new Date(event.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-4 flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Back to Events
      </button>

      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="relative aspect-[16/8] overflow-hidden bg-neutral-100">
          <Image src={event.image} alt={event.name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          {/* Partiful-style big countdown block */}
          <div className="absolute right-4 top-4 flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-white/95 leading-none shadow-lg">
            <span className="text-xl font-bold text-neutral-900">{daysAway}</span>
            <span className="text-[9px] uppercase text-neutral-400">days left</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-6">
            <span className="inline-flex items-center rounded-full bg-[#D4AF37] px-3 py-1 text-xs font-semibold text-neutral-900">
              {event.category}
            </span>
            <h1 className="mt-2 text-2xl font-semibold text-white drop-shadow md:text-3xl">{event.name}</h1>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 overflow-hidden rounded-full bg-neutral-100">
              <Image src={event.organizerLogo} alt={event.organizer} fill className="object-cover" />
            </div>
            <span className="text-sm text-neutral-600">Hosted by {event.organizer}</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <span className="flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700">
              <Calendar size={13} />
              {new Date(event.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700">
              <MapPin size={13} /> {event.location}
            </span>
          </div>

          <p className="mt-4 text-base leading-relaxed text-neutral-700">{event.description}</p>

          {/* Partiful-style "who's going" section */}
          <div className="mt-6 rounded-2xl bg-neutral-50 p-4">
            <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-neutral-900">
              <Users size={15} /> Who&apos;s going
            </div>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2.5">
                {attendeeAvatars.map((a, idx) => (
                  <div key={idx} className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-white">
                    <Image src={a} alt="" fill className="object-cover" />
                  </div>
                ))}
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-semibold text-white ring-2 ring-white">
                  +{Math.max(0, event.attendees - attendeeAvatars.length).toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
            <span className="text-lg font-semibold text-neutral-900">{event.price}</span>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={handleRsvp}
              disabled={rsvped}
              className="relative flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-[#c4a030] disabled:opacity-70">
              {rsvped && <Check size={15} />}
              {rsvped ? 'Registered' : 'RSVP Now'}
              <AnimatePresence>
                {celebrate && (
                  <motion.span
                    initial={{ opacity: 1, scale: 0.5, y: 0 }}
                    animate={{ opacity: 0, scale: 1.6, y: -30 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="pointer-events-none absolute -top-2 right-2 text-[#D4AF37]">
                    <PartyPopper size={22} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

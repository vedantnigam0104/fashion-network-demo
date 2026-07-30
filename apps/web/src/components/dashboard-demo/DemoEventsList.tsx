'use client';

/**
 * Events -- redesigned in a Partiful (playful gradient hero cards,
 * stacked "who's going" avatars) x Eventbrite (clean category chips,
 * clear date/price hierarchy) hybrid style. Framer Motion stagger-in
 * on the grid and hover lift on every card.
 */

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Calendar, Users } from 'lucide-react';
import { eventService, type EventItem } from '@/src/services/eventsCollabsNetworkService';

const CATEGORY_GRADIENTS: Record<string, string> = {
  'Runway Show': 'from-[#D4AF37] to-[#f5deb3]',
  Showcase: 'from-rose-400 to-amber-200',
  Summit: 'from-indigo-400 to-sky-200',
};

const attendeeAvatars = [
  '/images/about-us/about-us-2.jpg',
  '/images/about-us/our-vision-2.jpg',
  '/images/about-us/our-mission-2.jpg',
];

export default function DemoEventsList() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventService.getEvents().then((data) => {
      setEvents(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Events</h1>
          <p className="mt-1 text-base text-neutral-500">
            Fashion shows, summits, and showcases happening around the world.
          </p>
        </div>
        <Link
          href="/events/create"
          className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.03] hover:bg-[#c4a030]">
          Create Event
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-neutral-100" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {events.map((event, i) => {
            const daysAway = Math.max(
              0,
              Math.ceil((new Date(event.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)),
            );
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-xl">
                <Link href={`/event-details/${event.id}`}>
                  <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
                    <Image
                      src={event.image}
                      alt={event.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span
                      className={`absolute left-3 top-3 inline-flex items-center rounded-full bg-gradient-to-r ${
                        CATEGORY_GRADIENTS[event.category] ?? 'from-[#D4AF37] to-[#f5deb3]'
                      } px-3 py-1 text-xs font-semibold text-neutral-900 shadow`}>
                      {event.category}
                    </span>
                    {/* Partiful-style countdown badge */}
                    <div className="absolute right-3 top-3 flex h-12 w-12 flex-col items-center justify-center rounded-xl bg-white/95 leading-none shadow">
                      <span className="text-sm font-bold text-neutral-900">{daysAway}</span>
                      <span className="text-[8px] uppercase text-neutral-400">days</span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="text-base font-semibold text-white drop-shadow">{event.name}</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-neutral-500">by {event.organizer}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-neutral-400">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {event.location}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      {/* Partiful-style "who's going" avatar stack */}
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {attendeeAvatars.map((a, idx) => (
                            <div key={idx} className="relative h-6 w-6 overflow-hidden rounded-full ring-2 ring-white">
                              <Image src={a} alt="" fill className="object-cover" />
                            </div>
                          ))}
                        </div>
                        <span className="flex items-center gap-1 text-xs text-neutral-400">
                          <Users size={12} /> {event.attendees.toLocaleString()} going
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-neutral-900">{event.price}</div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

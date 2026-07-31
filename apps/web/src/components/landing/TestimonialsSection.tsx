'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { landingService, type Testimonial } from '@/src/services/landingService';

/**
 * Matches Project A's (ThreadWire) TestimonialCard exactly: rating at
 * top, quote body, border-top divider before the attributed avatar.
 */
export default function TestimonialsSection() {
  const [items, setItems] = useState<Testimonial[]>([]);

  useEffect(() => {
    landingService.getTestimonials().then(setItems);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
          Success stories from our community
        </h2>
        <p className="mt-2 text-sm text-neutral-500">
          Real people, real bookings, real careers built on THREADWIRE.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {items.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
            <div className="flex">
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  size={14}
                  className={
                    idx < t.rating
                      ? 'fill-[#D4AF37] text-[#D4AF37]'
                      : 'fill-neutral-200 text-neutral-200 dark:fill-neutral-700 dark:text-neutral-700'
                  }
                />
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-neutral-100 pt-4 dark:border-neutral-800">
              <div className="relative h-10 w-10 overflow-hidden rounded-full">
                <Image src={t.avatar} alt={t.name} fill className="object-cover" />
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                  {t.name}
                </p>
                <p className="text-xs text-neutral-400">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { landingService, type PlatformStat } from '@/src/services/landingService';

/**
 * Count-up-on-scroll stat, matching Project A's (ThreadWire)
 * AnimatedStat component exactly.
 */
function AnimatedStat({ stat, delay }: { stat: PlatformStat; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.floor(progress * stat.value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, stat.value]);

  return (
    <div ref={ref} className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay }}
        className="text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white md:text-5xl">
        {count.toLocaleString()}
        {stat.suffix}
      </motion.div>
      <p className="mt-1 text-sm text-neutral-500">{stat.label}</p>
    </div>
  );
}

export default function PlatformStatsSection() {
  const [stats, setStats] = useState<PlatformStat[]>([]);

  useEffect(() => {
    landingService.getStatsAndFaqs().then((d) => setStats(d.stats));
  }, []);

  return (
    <section className="border-y border-neutral-200 bg-neutral-50 py-14 dark:border-neutral-800 dark:bg-neutral-900/40">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 sm:grid-cols-4">
        {stats.map((s, i) => (
          <AnimatedStat key={s.label} stat={s} delay={i * 0.1} />
        ))}
      </div>
    </section>
  );
}

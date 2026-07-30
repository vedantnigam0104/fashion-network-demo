'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { Plus, Trash2, Star } from 'lucide-react';
import { businessPortalService, type BusinessPortal } from '@/src/services/businessPortalService';

export default function DemoPortalsList({
  title,
  status,
}: {
  title: string;
  status: 'PUBLISH' | 'DRAFT';
}) {
  const [portals, setPortals] = useState<BusinessPortal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    businessPortalService.getPortals().then((data) => {
      setPortals(data.filter((p) => p.status === status));
      setLoading(false);
    });
  }, [status]);

  const handleDelete = async (id: string) => {
    await businessPortalService.deletePortal(id);
    setPortals((prev) => prev.filter((p) => p.id !== id));
    toast('Portal deleted');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">{title}</h1>
        <Link
          href="/business-portal-describe-business"
          className="flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:scale-[1.03] hover:bg-[#c4a030] active:scale-[0.96]">
          <Plus className="h-4 w-4" /> Create Portal
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="h-40 animate-pulse rounded-2xl bg-neutral-100" />
          ))}
        </div>
      ) : portals.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 px-6 py-16 text-center">
          <p className="text-sm text-neutral-500">No {status === 'DRAFT' ? 'drafts' : 'published portals'} yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {portals.map((portal, i) => (
            <motion.div
              key={portal.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -3 }}
              className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md">
              <div className="flex gap-4 p-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                  <Image src={portal.logo} alt={portal.name} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/business/edit?businessId=${portal.id}`} className="truncate text-base font-semibold text-neutral-900 hover:underline">
                    {portal.name}
                  </Link>
                  <p className="truncate text-sm text-neutral-500">{portal.tagline}</p>
                  {status === 'PUBLISH' && (
                    <span className="mt-1 flex items-center gap-1 text-xs text-neutral-400">
                      <Star size={12} className="fill-[#D4AF37] text-[#D4AF37]" />
                      {portal.rating} ({portal.reviewCount})
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(portal.id)}
                  aria-label="Delete"
                  className="h-fit rounded-full border border-neutral-200 p-2 text-neutral-500 hover:border-neutral-900">
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

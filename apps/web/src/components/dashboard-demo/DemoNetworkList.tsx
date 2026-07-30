'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Check, UserPlus } from 'lucide-react';
import NetworkPageShell from '@/src/components/network/NetworkPageShell';
import { type NetworkPerson } from '@/src/services/eventsCollabsNetworkService';

export default function DemoNetworkList({
  title,
  loader,
}: {
  title: string;
  loader: () => Promise<NetworkPerson[]>;
}) {
  const [people, setPeople] = useState<NetworkPerson[]>([]);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState<Record<string, boolean>>({});
  const [search, setSearch] = useState('');

  useEffect(() => {
    loader().then((data) => {
      setPeople(data);
      setLoading(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = people.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <NetworkPageShell title={`${title} (${people.length})`}>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name..."
        className="mb-4 max-w-xs rounded-full border border-neutral-300 px-4 py-2 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-neutral-700 dark:bg-neutral-800"
      />

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-16 rounded-xl bg-neutral-200/60 dark:bg-neutral-800/60" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-sm text-neutral-500">Nobody here yet.</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ x: 2 }}
              className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 p-3 transition-shadow hover:shadow-sm dark:border-neutral-800">
              <Link href={`/creator/${p.id}`} className="flex min-w-0 flex-1 items-center gap-3">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-neutral-100 ring-0 transition-all hover:ring-2 hover:ring-[#D4AF37]/40">
                  <Image src={p.avatar} alt={p.name} fill className="object-cover" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-neutral-900 dark:text-white">{p.name}</div>
                  <div className="truncate text-xs text-neutral-500">
                    {p.title}
                    {p.mutualConnections !== undefined && ` · ${p.mutualConnections} mutual`}
                  </div>
                </div>
              </Link>
              <motion.button
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() => setConnected((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                className={`flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  connected[p.id]
                    ? 'border-neutral-200 text-neutral-400'
                    : 'border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-neutral-900'
                }`}>
                {connected[p.id] ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Connected
                  </>
                ) : (
                  <>
                    <UserPlus className="h-3.5 w-3.5" /> Connect
                  </>
                )}
              </motion.button>
            </motion.div>
          ))}
        </div>
      )}
    </NetworkPageShell>
  );
}

'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { ChevronDown, MapPin, Plus, Search, X } from 'lucide-react';
import type { TalentNetwork, NetworkMember } from '@/src/services/myProfileService';

const NETWORK_TYPES = ['Tailors', 'Models', 'Photographers', 'Stylists', 'Makeup Artists'];

/**
 * Matches Angular's PortfolioNetworkComponent: search users in your
 * networks, Create New Network / Invite to Network actions, and an
 * accordion listing each network with size/locations/average-credits
 * stats and member cards (View Profile / Remove).
 */
export default function NetworkTab({
  networks,
  onCreateNetwork,
  onRemoveMember,
}: {
  networks: TalentNetwork[];
  onCreateNetwork: (name: string, type: string, visibility: string) => void;
  onRemoveMember: (networkId: string, memberId: string) => void;
}) {
  const [search, setSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [openId, setOpenId] = useState<string | null>(networks[0]?.id ?? null);

  const filteredNetworks = search.trim()
    ? networks.filter((n) => n.members.some((m) => m.name.toLowerCase().includes(search.trim().toLowerCase())))
    : networks;

  return (
    <div className="py-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-3">
          <h2 className="text-xl font-semibold text-neutral-900">Network</h2>
          <div className="relative max-w-xs flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users in your networks"
              className="w-full rounded-full border border-neutral-300 py-2 pl-8 pr-3 text-xs outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setCreateOpen(true)} className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:border-neutral-900">
            Create New Network
          </button>
          <button type="button" onClick={() => toast('Invite link copied')} className="rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800">
            Invite to Network
          </button>
        </div>
      </div>

      {networks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 py-16 text-center">
          <h3 className="font-semibold text-neutral-900">Start building your first network</h3>
          <p className="mt-1 text-sm text-neutral-500">Create a new network, add and organise talent to show off your network!</p>
          <button type="button" onClick={() => setCreateOpen(true)} className="mt-4 rounded-full bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030]">
            Create New Network
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNetworks.map((net) => (
            <div key={net.id} className="overflow-hidden rounded-2xl border border-neutral-200">
              <button
                type="button"
                onClick={() => setOpenId(openId === net.id ? null : net.id)}
                className="flex w-full flex-wrap items-center justify-between gap-3 bg-neutral-900 px-5 py-4 text-left text-white">
                <div>
                  <p className="text-base font-semibold">{net.name}</p>
                  <div className="mt-1 flex flex-wrap gap-3 text-xs text-white/60">
                    <span>Network size: {net.members.length}</span>
                    <span>Locations: {net.locations || '--'}</span>
                    <span>Average Credits: {net.averageCredits}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-white/30 px-3 py-1.5 text-xs font-medium">Manage</span>
                  <ChevronDown size={16} className={`transition-transform ${openId === net.id ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {openId === net.id && (
                <div className="p-5">
                  {net.members.length === 0 ? (
                    <p className="py-4 text-center text-sm text-neutral-500">No members in this network yet.</p>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {net.members.map((m) => (
                        <MemberCard key={m.id} member={m} onRemove={() => onRemoveMember(net.id, m.id)} />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {createOpen && (
        <CreateNetworkModal
          onClose={() => setCreateOpen(false)}
          onCreate={(name, type, visibility) => {
            onCreateNetwork(name, type, visibility);
            setCreateOpen(false);
          }}
        />
      )}
    </div>
  );
}

function MemberCard({ member, onRemove }: { member: NetworkMember; onRemove: () => void }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-neutral-200 p-3">
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-neutral-100">
        <Image src={member.avatar} alt={member.name} fill className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-neutral-900">{member.name}</p>
        <p className="truncate text-xs text-neutral-400">@{member.handle}</p>
        <p className="flex items-center gap-1 truncate text-xs text-neutral-500"><MapPin size={11} /> {member.location}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-1">
        <Link href={`/creator/${member.id}`} className="rounded-full border border-neutral-300 px-3 py-1 text-center text-[11px] font-medium hover:border-neutral-900">View</Link>
        <button type="button" onClick={onRemove} className="rounded-full border border-neutral-300 px-3 py-1 text-[11px] font-medium hover:border-neutral-900">Remove</button>
      </div>
    </div>
  );
}

function CreateNetworkModal({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (name: string, type: string, visibility: string) => void;
}) {
  const [name, setName] = useState('');
  const [type, setType] = useState(NETWORK_TYPES[0]);
  const [visibility, setVisibility] = useState('On Request');
  const [search, setSearch] = useState('');

  const inputClass = 'w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

  const handleSubmit = () => {
    if (!name.trim()) {
      toast('Please enter a network name.');
      return;
    }
    onCreate(name.trim(), type, visibility);
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Create New Network</h2>
          <button type="button" onClick={onClose}><X className="h-5 w-5 text-neutral-400" /></button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-700">Network Name *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-700">Network Type *</label>
            <select value={type} onChange={(e) => setType(e.target.value)} className={inputClass}>
              {NETWORK_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-700">Visibility *</label>
            <select value={visibility} onChange={(e) => setVisibility(e.target.value)} className={inputClass}>
              <option>On Request</option>
              <option>Public</option>
              <option>Private</option>
            </select>
          </div>
        </div>

        <div className="mt-5 border-t border-neutral-100 pt-4">
          <h3 className="mb-2 text-sm font-semibold text-neutral-900">Invite talent to join your network</h3>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, email, or handle" className={`${inputClass} pl-9`} />
          </div>
        </div>

        <div className="mt-6 flex justify-between border-t border-neutral-100 pt-4">
          <button type="button" onClick={onClose} className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium">Cancel</button>
          <button type="button" onClick={handleSubmit} className="flex items-center gap-1.5 rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800">
            <Plus size={15} /> Create Network
          </button>
        </div>
      </div>
    </div>
  );
}

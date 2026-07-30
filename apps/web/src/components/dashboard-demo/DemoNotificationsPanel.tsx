'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Check, X, Bell, Heart, MessageSquare, UserPlus, Briefcase, Calendar } from 'lucide-react';
import {
  notificationMockService,
  type NotificationEntry,
} from '@/src/services/demoModuleServices';

export function useDemoNotifications() {
  const [notifications, setNotifications] = useState<NotificationEntry[]>([]);
  useEffect(() => {
    notificationMockService.getNotifications().then(setNotifications);
  }, []);
  const unreadCount = notifications.filter((n) => !n.read).length;
  return { notifications, setNotifications, unreadCount };
}

const ICON_MAP: Record<string, typeof Heart> = {
  like: Heart,
  comment: MessageSquare,
  connect_request: UserPlus,
  connect_accept: UserPlus,
  job_application: Briefcase,
  event: Calendar,
};

export default function DemoNotificationsPanel({
  notifications,
  setNotifications,
  onClose,
}: {
  notifications: NotificationEntry[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationEntry[]>>;
  onClose: () => void;
}) {
  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const respond = (id: string, action: 'accepted' | 'declined') => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              read: true,
              actionable: false,
              message:
                action === 'accepted'
                  ? n.message.replace('sent you a connection request', 'is now connected with you')
                  : 'Connection request declined',
            }
          : n,
      ),
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.15 }}
      className="absolute right-0 top-full z-50 mt-2 w-[360px] rounded-2xl border border-neutral-200 bg-white shadow-xl">
      <div className="flex items-center justify-between px-5 pt-4">
        <h3 className="text-sm font-semibold text-neutral-900">Notifications</h3>
        {notifications.some((n) => !n.read) && (
          <button
            type="button"
            onClick={markAllRead}
            className="text-xs font-medium text-neutral-500 transition-colors hover:text-[#a8862a]">
            Mark all as read
          </button>
        )}
      </div>
      <div className="mt-3 h-px bg-neutral-100" />
      <div className="max-h-96 overflow-y-auto p-2">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-center">
            <Bell className="h-8 w-8 text-neutral-300" />
            <p className="text-sm text-neutral-500">No notifications</p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {notifications.map((n, i) => {
              const TypeIcon = ICON_MAP[n.type] ?? Bell;
              return (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => markRead(n.id)}
                  className={`flex cursor-pointer gap-3 rounded-xl p-3 transition-colors hover:bg-neutral-50 ${!n.read ? 'bg-neutral-50' : ''}`}>
                  <Link href={`/creator/${n.actor.id}`} onClick={(e) => e.stopPropagation()} className="relative h-9 w-9 shrink-0">
                    <div className="relative h-9 w-9 overflow-hidden rounded-full bg-neutral-100">
                      <Image src={n.actor.avatar} alt={n.actor.name} fill className="object-cover" />
                    </div>
                    <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#D4AF37] text-white ring-2 ring-white">
                      <TypeIcon className="h-2.5 w-2.5" />
                    </span>
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-neutral-700">
                      <span className="font-semibold text-neutral-900">{n.actor.name}</span> {n.message}
                    </p>
                    <p className="mt-0.5 text-[11px] text-neutral-400">{n.timestamp}</p>
                    {n.actionable && (
                      <div className="mt-2 flex gap-2">
                        <motion.button
                          whileTap={{ scale: 0.92 }}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            respond(n.id, 'accepted');
                          }}
                          className="flex items-center gap-1 rounded-full bg-[#D4AF37] px-3 py-1 text-xs font-medium text-neutral-900 transition-colors hover:bg-[#c4a030]">
                          <Check className="h-3 w-3" /> Accept
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.92 }}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            respond(n.id, 'declined');
                          }}
                          className="flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium transition-colors hover:border-neutral-900">
                          <X className="h-3 w-3" /> Decline
                        </motion.button>
                      </div>
                    )}
                  </div>
                  {!n.read && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#D4AF37]" />}
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
}

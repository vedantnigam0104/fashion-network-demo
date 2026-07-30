'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Folder as FolderIcon,
  FileImage,
  FileVideo,
  FileAudio,
  FileArchive,
  File as FileIcon,
  Star,
  Archive,
  Trash2,
  RotateCcw,
  MoreVertical,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@shared/ui';
import { groupByDate, type LockerItem } from '@/src/lib/lockerStore';

const ICONS: Record<string, typeof FileIcon> = {
  image: FileImage,
  video: FileVideo,
  audio: FileAudio,
  zip: FileArchive,
  document: FileIcon,
};

export default function LockerGrid({
  items,
  mode,
  onStar,
  onArchive,
  onTrash,
  onRestore,
  onDeleteForever,
}: {
  items: LockerItem[];
  mode: 'browse' | 'trash';
  onStar?: (id: string) => void;
  onArchive?: (id: string) => void;
  onTrash?: (id: string) => void;
  onRestore?: (id: string) => void;
  onDeleteForever?: (id: string) => void;
}) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 px-6 py-16 text-center dark:border-neutral-700">
        <FolderIcon className="mb-3 h-8 w-8 text-neutral-400" />
        <div className="text-sm text-muted-foreground">
          {mode === 'trash' ? 'Trash is empty' : 'No files here yet'}
        </div>
      </div>
    );
  }

  const grouped = groupByDate(items);
  const order = ['Today', 'Last week', 'Last month', 'Older'];

  return (
    <div className="space-y-8">
      {order
        .filter((bucket) => grouped[bucket]?.length)
        .map((bucket) => (
          <div key={bucket}>
            <div className="mb-3 text-sm font-semibold text-muted-foreground">
              {bucket}
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {grouped[bucket].map((item, idx) => {
                const Icon =
                  item.type === 'folder'
                    ? FolderIcon
                    : ICONS[item.type] ?? FileIcon;
                const content = (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    whileHover={{ y: -3 }}
                    className="group relative flex aspect-square flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 p-3 transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900">
                    {item.type === 'image' && item.src ? (
                      <Image
                        src={item.src}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <Icon className="h-10 w-10 text-neutral-400" />
                    )}
                    {item.starred && (
                      <Star className="absolute left-2 top-2 h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                    )}
                  </motion.div>
                );

                return (
                  <div key={item.id} className="space-y-1">
                    {item.type === 'folder' ? (
                      <Link href={`/locker/folder/${item.id}`}>{content}</Link>
                    ) : item.src ? (
                      <a href={item.src} target="_blank" rel="noopener noreferrer">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                    <div className="flex items-center justify-between gap-1">
                      <span className="truncate text-xs">{item.name}</span>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button
                            type="button"
                            className="shrink-0 rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800"
                            aria-label="More options">
                            <MoreVertical className="h-3.5 w-3.5" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {mode === 'browse' && onStar && (
                            <DropdownMenuItem onClick={() => onStar(item.id)}>
                              <Star className="h-3.5 w-3.5" />{' '}
                              {item.starred ? 'Unstar' : 'Star'}
                            </DropdownMenuItem>
                          )}
                          {mode === 'browse' && onArchive && (
                            <DropdownMenuItem onClick={() => onArchive(item.id)}>
                              <Archive className="h-3.5 w-3.5" />{' '}
                              {item.archived ? 'Unarchive' : 'Archive'}
                            </DropdownMenuItem>
                          )}
                          {mode === 'browse' && onTrash && (
                            <DropdownMenuItem onClick={() => onTrash(item.id)}>
                              <Trash2 className="h-3.5 w-3.5" /> Move to Trash
                            </DropdownMenuItem>
                          )}
                          {mode === 'trash' && onRestore && (
                            <DropdownMenuItem onClick={() => onRestore(item.id)}>
                              <RotateCcw className="h-3.5 w-3.5" /> Restore
                            </DropdownMenuItem>
                          )}
                          {mode === 'trash' && onDeleteForever && (
                            <DropdownMenuItem
                              onClick={() => onDeleteForever(item.id)}>
                              <Trash2 className="h-3.5 w-3.5" /> Delete Forever
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
    </div>
  );
}

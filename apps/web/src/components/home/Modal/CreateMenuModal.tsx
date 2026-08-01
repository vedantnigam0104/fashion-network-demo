'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogPortal,
} from '@shared/ui/Dialog';
import { FolderPlus, UsersRound, Briefcase } from 'lucide-react';
import { Button } from '@shared/ui';
export type CreateMenuOption = 'portfolio' | 'collab' | 'job';

interface CreateMenuModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect?: (option: CreateMenuOption) => void;
}

export default function CreateMenuModal({
  open,
  onOpenChange,
  onSelect,
}: CreateMenuModalProps) {
  const router = useRouter();

  const handleSelect = (opt: CreateMenuOption) => () => {
    onOpenChange(false);
    onSelect?.(opt);
    if (opt === 'portfolio') {
      router.push('/portfolio/create_album');
    }
    if (opt === 'job') {
      router.push('/jobs/post-a-job');
    }
    // 'collab' is handled by the parent via onSelect -- this component
    // gets unmounted the instant onOpenChange(false) runs (its parent
    // renders it as `{createOpen && <CreateMenuModal .../>}`), so any
    // modal state or rendering kept inside here would be torn down
    // before it could ever show.
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        {/* Overlay with blur */}
        {/* <DialogOverlay className="fixed inset-0 z-40 bg-transparent backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" /> */}

        {/* Content */}
        <DialogContent className="fixed left-1/2 top-1/2 z-[999] w-[520px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 transform-gpu rounded-2xl border border-black/5 bg-white/90 p-4 shadow-2xl outline-none transition-transform duration-300 ease-out dark:border-white/10 dark:bg-neutral-900/90">
          <div className="flex flex-col divide-y divide-neutral-200/80 dark:divide-neutral-800/80">
            <ActionRow
              icon={<FolderPlus className="size-5" />}
              title="Create Portfolio"
              subtitle="Build a Portfolio to showcase your work"
              onClick={handleSelect('portfolio')}
            />

            <ActionRow
              icon={<UsersRound className="size-5" />}
              title="Create Instant Collab"
              subtitle="Find creative professional roles"
              onClick={handleSelect('collab')}
            />

            <ActionRow
              icon={<Briefcase className="size-5" />}
              title="Create a Job Post"
              subtitle="Reach more qualified applicants"
              onClick={handleSelect('job')}
            />
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}

function ActionRow({
  icon,
  title,
  subtitle,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-start gap-3 px-4 py-4 text-left transition-colors hover:scale-[1.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-600">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 transition-all group-hover:scale-110 dark:bg-neutral-800">
        {icon}
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-[15px] font-semibold text-neutral-900 dark:text-neutral-100">
          {title}
        </span>
        <span className="truncate text-sm text-neutral-600 dark:text-neutral-400">
          {subtitle}
        </span>
      </div>
      {/* <span className="ml-auto pl-3 text-neutral-400 transition-transform group-hover:translate-x-0.5">
        →
      </span> */}
    </button>
  );
}

/* --------------------------------------------------------------------
 * Demo usage (optional): remove if you wire it to your Create button
 * ------------------------------------------------------------------*/
export function DemoCreateButton() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Button onClick={() => setOpen(true)}>Open Create Modal</Button>
      <CreateMenuModal
        open={open}
        onOpenChange={setOpen}
        onSelect={(opt) => console.log('selected:', opt)}
      />
    </div>
  );
}
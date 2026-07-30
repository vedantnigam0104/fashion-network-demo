'use client';

import * as React from 'react';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogSeparator,
} from '@shared/ui/ThemedDialog';
import { Pencil, X } from 'lucide-react';
import CountryDialCodeSelect from './CountryDialCodeSelect';
import { COUNTRY_OPTIONS } from './country-codes';

interface Props {
  trigger?: React.ReactNode;
  initialEmail?: string;
  initialPhone?: string;
  initialWebsite?: string;
  onSave?: (data: {
    email: string;
    phone: string;
    website: string;
  }) => void | Promise<void>;
  buttonClassName?: string;
}

export default function EditContactDetailsModal({
  trigger,
  initialEmail = '',
  initialPhone = '',
  initialWebsite = '',
  onSave,
  buttonClassName = '',
}: Props) {
  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState(initialEmail);
  const [phone, setPhone] = React.useState(initialPhone);
  const [website, setWebsite] = React.useState(initialWebsite);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [country, setCountry] = React.useState(
    COUNTRY_OPTIONS.find((c) => c.code === 'US')!,
  );
  // refs/state
  const leftAdornmentRef = React.useRef<HTMLDivElement>(null);
  const [padLeftPx, setPadLeftPx] = React.useState<number>(92);

  React.useEffect(() => {
    if (!open) {
      return;
    }
    setEmail(initialEmail);
    setPhone(initialPhone);
    setWebsite(initialWebsite);
    setError(null);
  }, [open, initialEmail, initialPhone, initialWebsite]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      setError('Email is required.');
      return;
    }
    try {
      setSaving(true);
      await onSave?.({
        email: email.trim(),
        phone: phone.trim(),
        website: website.trim(),
      });
      setOpen(false);
    } finally {
      setSaving(false);
    }
  }

  React.useEffect(() => {
    const el = leftAdornmentRef.current;
    if (!el) {
      return;
    }

    const update = () => setPadLeftPx((el.offsetWidth || 80) + 16); // 16px gap
    update();

    const ro = new ResizeObserver(() => update());
    ro.observe(el);

    const onResize = () => update();
    window.addEventListener('resize', onResize);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ? (
          <>{trigger}</>
        ) : (
          <button
            type="button"
            aria-label="Edit contact"
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 ${buttonClassName}`}>
            <Pencil className="h-4 w-4" />
          </button>
        )}
      </DialogTrigger>

      {/* allow popovers to extend outside; some dialog shells default to overflow-hidden */}
      <DialogContent className="w-[560px] max-w-[92vw] overflow-visible">
        <DialogClose
          className="absolute right-4 top-5 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          aria-label="Close">
          <X className="h-6 w-6" />
        </DialogClose>

        <div className="px-6 pb-3 pt-5">
          <DialogTitle className="text-[16px] font-semibold text-neutral-900 dark:text-neutral-100">
            Edit Contact Details
          </DialogTitle>
        </div>
        <DialogSeparator />

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-5">
          {/* Email */}
          <div>
            <label
              htmlFor="edit-email"
              className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="edit-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-md border border-neutral-200 bg-neutral-100 px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
            />
          </div>

          {/* Phone with country picker */}
          <div>
            <label
              htmlFor="edit-phone"
              className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
              Phone
            </label>

            <div className="relative mt-2">
              {/* Left overlay: flag + chevron + +code (this is what we measure) */}
              <div
                ref={leftAdornmentRef}
                className="absolute left-2 top-1/2 flex -translate-y-1/2 items-center gap-2"
                aria-hidden>
                <CountryDialCodeSelect
                  value={country}
                  onChange={(c) => {
                    setCountry(c);
                    // re-measure after country change
                    requestAnimationFrame(() => {
                      const el = leftAdornmentRef.current;
                      if (el) {
                        setPadLeftPx((el.offsetWidth || 80) + 16);
                      }
                    });
                  }}
                  className="min-w-9 justify-center"
                />
                <span className="text-sm tabular-nums text-neutral-600 dark:text-neutral-400">
                  {country.dial}
                </span>
              </div>

              {/* Input with dynamic padding-left so text never overlaps */}
              <input
                id="edit-phone"
                type="tel"
                inputMode="tel"
                placeholder="(987) 654-321"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ paddingLeft: padLeftPx }}
                className="w-full rounded-md border border-neutral-200 bg-neutral-100 py-2 pr-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
              />
            </div>
          </div>

          {/* Website */}
          <div>
            <label
              htmlFor="edit-website"
              className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
              Website
            </label>
            <input
              id="edit-website"
              type="text"
              placeholder="www.example.com"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="mt-2 w-full rounded-md border border-neutral-200 bg-neutral-100 px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <DialogSeparator className="!mt-6" />

          <DialogFooter className="items-center justify-end gap-2 px-0 py-4">
            <button
              type="submit"
              disabled={saving}
              className="h-10 rounded-full bg-neutral-900 px-6 text-sm font-semibold text-white hover:brightness-95 disabled:opacity-60 dark:bg-white dark:text-neutral-900">
              {saving ? 'Saving…' : 'Save'}
            </button>

            <DialogClose asChild>
              <button
                type="button"
                className="h-10 rounded-full border border-neutral-300 px-5 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800">
                Cancel
              </button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

import React, { useState } from 'react';
import { Button, Card, Input } from '@shared/ui';
import { MonthSelect } from '@/src/components/common/MonthSelect';
import { YearSelect } from '@/src/components/common/YearSelect';
import { toast } from 'sonner';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  month: '',
  year: '',
  message: '',
};

export function VendorForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function onChange<K extends keyof typeof form>(key: K, value: string) {
    setForm((s) => ({ ...s, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));

    // Allow another submission if user starts typing again
    if (submitted) {
      setSubmitted(false);
    }
  }

  function validate() {
    const next: Record<string, string> = {};

    if (!form.name.trim()) next.name = 'Name is required.';
    if (!form.phone.trim()) next.phone = 'Phone is required.';
    if (!form.email.trim()) next.email = 'Email is required.';
    if (!form.month) next.month = 'Month is required.';
    if (!form.year) next.year = 'Year is required.';
    if (!form.message.trim()) next.message = 'Message is required.';

    return next;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    try {
      setIsSubmitting(true);

      // Replace this with your actual API call
      console.log('submit', form);

      // Simulate API request
      await new Promise((resolve) => setTimeout(resolve, 800));

      setSubmitted(true);

      toast.success('Your message has been sent successfully!');

      // Reset form
      setForm(initialForm);
      setErrors({});
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="sticky w-full rounded-xl bg-neutral-600 p-6 text-white">
      <h3 className="text-lg font-semibold">Message vendor</h3>
      <p className="mt-1 text-sm">
        Fill Out the Form to Get a Quick Response
      </p>

      <form onSubmit={onSubmit} className="mt-5 space-y-4">
        <div>
          <label className="text-sm">First & Last Name</label>
          <Input
            value={form.name}
            className="mt-1 px-4"
            appearance="soft"
            onChange={(e) => onChange('name', e.target.value)}
          />
          {errors.name && (
            <div className="mt-1 text-sm text-red-500">{errors.name}</div>
          )}
        </div>

        <div>
          <label className="text-sm">Email</label>
          <Input
            value={form.email}
            className="mt-1 px-4"
            appearance="soft"
            onChange={(e) => onChange('email', e.target.value)}
          />
          {errors.email && (
            <div className="mt-1 text-sm text-red-500">{errors.email}</div>
          )}
        </div>

        <div>
          <label className="text-sm">Phone</label>
          <Input
            value={form.phone}
            className="mt-1 px-4"
            appearance="soft"
            onChange={(e) => onChange('phone', e.target.value)}
          />
          {errors.phone && (
            <div className="mt-1 text-sm text-red-500">{errors.phone}</div>
          )}
        </div>

        <div className="flex gap-3">
          <div className="flex-1">
            <label className="text-sm">Month</label>
            <MonthSelect
              value={form.month}
              onChange={(v) => onChange('month', v)}
            />
            {errors.month && (
              <p className="mt-1 text-sm text-red-500">{errors.month}</p>
            )}
          </div>

          <div className="flex-1">
            <label className="text-sm">Year</label>
            <YearSelect
              value={form.year}
              onChange={(v) => onChange('year', v)}
            />
            {errors.year && (
              <p className="mt-1 text-sm text-red-500">{errors.year}</p>
            )}
          </div>
        </div>

        <div>
          <label className="text-sm">Message</label>
          <textarea
            value={form.message}
            onChange={(e) => onChange('message', e.target.value)}
            className="mt-2 block min-h-[100px] w-full rounded-sm bg-neutral-100 p-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus-visible:ring-0 dark:bg-neutral-700 dark:text-neutral-100 dark:placeholder:text-neutral-400"
          />
          {errors.message && (
            <div className="mt-1 text-sm text-red-500">
              {errors.message}
            </div>
          )}
        </div>

        <Button
          type="submit"
          className="mt-2 w-full"
          height="36px"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? 'Sending...'
            : submitted
            ? 'Submitted ✓'
            : 'Send'}
        </Button>
      </form>
    </Card>
  );
}

export default VendorForm;

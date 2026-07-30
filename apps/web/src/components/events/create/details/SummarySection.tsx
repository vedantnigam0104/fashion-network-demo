import React from 'react';
import { useFormContext } from '@/src/context/event-context';
import { Label, Separator, Textarea } from '@shared/ui';
import { Edit } from 'lucide-react';

export default function SummarySection() {
  const { form, setField, setTouched, setError, errors } = useFormContext();

  const onChange = (v: string) => {
    const trimmed = v.slice(0, 140);
    setField('summary', trimmed);
    if (trimmed.length <= 140) setError('summary', undefined);
  };

  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-semibold">Summary</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Attract people's interest with a brief description that will appear
            at the top of your event page and be visible to attendees.
          </p>
        </div>
        <div className="mt-1">
          <Edit size={40} color="gray" />
        </div>
      </div>
      <Separator />

      <div>
        <Label>Add Summary *</Label>
        <Textarea
          className="bg-white dark:bg-[#242526]"
          rows={3}
          value={form.summary ?? ''}
          placeholder="Craft a concise event summary that generates enthusiasm among potential attendees."
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => {
            setTouched('summary', true);
            if (!form.summary || form.summary.trim() === '') {
              setError('summary', 'Summary is required');
            } else if ((form.summary ?? '').length > 140) {
              setError('summary', 'Summary must be 140 characters or fewer.');
            } else setError('summary', undefined);
          }}
        />

        <div className="mt-1 flex items-center justify-between text-sm">
          <div className="text-muted-foreground">140 characters max</div>
          <div className="text-muted-foreground">
            {(form.summary ?? '').length}/140
          </div>
        </div>

        {errors.summary ? (
          <p className="mt-1 text-sm text-red-500">{errors.summary}</p>
        ) : null}
      </div>
    </section>
  );
}

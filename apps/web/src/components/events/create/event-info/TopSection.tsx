'use client';

// @/src/components/form/steps/event-info/TopFields.tsx
import React, { useEffect, useState } from 'react';
import { useFormContext } from '@/src/context/event-context';
import {
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Tags,
  TagsContent,
  TagsEmpty,
  TagsGroup,
  TagsInput,
  TagsList,
  TagsTrigger,
  TagsValue,
} from '@shared/ui';
import { NotebookPen, PlusIcon } from 'lucide-react';
// Restored locally -- previously imported from the old castings-protected
// module, which has been replaced as part of the Casting feature rebuild.
const PRODUCTION_OPTIONS = [
  { label: 'Runway Show', value: 'RUNWAY_SHOW' },
  { label: 'Photoshoot', value: 'PHOTOSHOOT' },
  { label: 'Editorial', value: 'EDITORIAL' },
  { label: 'Commercial', value: 'COMMERCIAL' },
  { label: 'Film / Video', value: 'FILM_VIDEO' },
  { label: 'Other', value: 'OTHER' },
];
import { lookUps } from '@shared/ui/constants/look-ups';

export default function TopFields({ userId }: { userId: string }) {
  const { form, setField, setTouched, setError, errors } = useFormContext();

  const initialTags = Array.isArray(form.tags) ? form.tags : [];
  const [newTag, setNewTag] = useState<string>('');
  const [tags, setTags] = useState<string[]>(
    initialTags.length
      ? initialTags.map((t) => (t.startsWith('#') ? t : `#${t}`))
      : [],
  );

  useEffect(() => {
    setField('tags', tags);
    setError('tags', undefined);
  }, [JSON.stringify(tags)]);

  useEffect(() => {
    const fTags = Array.isArray(form.tags) ? form.tags : [];
    const normalized = fTags.map((t) =>
      typeof t === 'string' && t.startsWith('#') ? t : `#${String(t)}`,
    );
    if (JSON.stringify(normalized) !== JSON.stringify(tags)) {
      setTags(normalized);
    }
  }, [form.tags]);

  const addTag = (raw: string) => {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return;

    const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;

    const exists = tags.some((t) => t.toLowerCase() === withHash.toLowerCase());
    if (exists) {
      setNewTag('');
      setTouched('tags', true);
      // optional: setError('tags', 'Tag already added');
      return;
    }

    const next = [...tags, withHash];
    setTags(next);
    setNewTag('');
    setTouched('tags', true);
    setError('tags', undefined);
  };

  const handleRemove = (value: string) => {
    const next = tags.filter((t) => t !== value);
    setTags(next);
    setTouched('tags', true);
    setError('tags', undefined);
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (newTag.trim()) addTag(newTag);
    }
    if (e.key === 'Escape') {
      setNewTag('');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-semibold">Basic Info</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Highlight your event's unique aspects by naming it and providing
            specific details to attract potential attendees.
          </p>
        </div>
        <div className="mt-1">
          <NotebookPen size={40} color="gray" />
        </div>
      </div>
      <Separator />
      <div>
        <Label>Event Title *</Label>
        <Input
          className="bg-white dark:bg-[#242526]"
          value={form.title ?? ''}
          onChange={(e) => setField('title', e.target.value)}
          required
          onBlur={() => {
            setTouched('title', true);
            if (!form.title || form.title.trim().length < 3) {
              setError('title', 'Title must be at least 3 characters');
            } else setError('title', undefined);
          }}
          placeholder="Be Precise and Detailed"
        />
        {errors.title ? (
          <span className="mt-1 text-sm text-red-500">{errors.title}</span>
        ) : null}
      </div>

      <div>
        <Label>Organiser</Label>
        <Input
          className="bg-white dark:bg-[#242526]"
          value={form.organiser?.length ? form.organiser : userId}
          disabled
          placeholder="Organiser name"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <Label>Type</Label>
          <Select
            key={`event-${form.type}`} // Force re-render with form loaded state
            value={form.type}
            onValueChange={(value) => setField('type', value)}>
            <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-700">
              <SelectValue placeholder="Select Event Type" />
            </SelectTrigger>
            <SelectContent>
              {PRODUCTION_OPTIONS.map(({ label, value }) => (
                <SelectItem key={label} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Category</Label>
          <Select
            key={`event-${form.category}`}
            value={form.category}
            onValueChange={(value) => setField('category', value)}>
            <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-700">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent>
              {lookUps
                .filter(({ name }) => name === 'PRODUCTION_CATEGORY')[0]
                .lookUps.map(({ name }) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label>Tags</Label>

        <Tags>
          <TagsTrigger className="rounded-md bg-white dark:bg-[#242526]">
            {tags.map((tag) => (
              <TagsValue key={tag} onRemove={() => handleRemove(tag)}>
                {tag}
              </TagsValue>
            ))}
          </TagsTrigger>

          <TagsContent>
            <div className="rounded-none px-2 py-1 dark:bg-[#242526]">
              <TagsInput
                value={newTag}
                onValueChange={(v: string) => setNewTag(v)}
                placeholder="Add tag and press Enter"
                onKeyDown={handleKeyDown}
              />
            </div>

            <TagsList>
              <TagsEmpty>
                <div className="px-3 py-2">
                  {newTag.trim() ? (
                    <button
                      type="button"
                      onClick={() => addTag(newTag)}
                      className="flex items-center justify-center gap-2 rounded px-3 py-1 text-sm hover:bg-slate-700">
                      <PlusIcon className="text-muted-foreground" size={14} />
                      Create tag:{' '}
                      <span className="ml-1 font-medium">
                        #{newTag.trim().replace(/^#/, '')}
                      </span>
                    </button>
                  ) : (
                    <div className="text-sm text-muted-foreground">
                      No tags available. Type and press Enter to create.
                    </div>
                  )}
                </div>
              </TagsEmpty>

              {/* Intentionally do not render any TagsGroup items since dropdown must remain empty */}
              <TagsGroup />
            </TagsList>
          </TagsContent>
        </Tags>
        <p className="mt-1 text-sm text-muted-foreground">
          Enhance the visibility of your event by including tags related to its
          topic.
        </p>
        {errors.tags ? (
          <span className="mt-1 text-sm text-red-500">{errors.tags}</span>
        ) : null}
      </div>
    </div>
  );
}

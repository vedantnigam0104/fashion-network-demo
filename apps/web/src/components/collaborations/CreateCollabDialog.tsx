'use client';

/**
 * Create / Edit Collaboration
 *
 * React port of Angular's `users/user-collabs/user-collabs.component.ts`
 * (222 lines, real). Angular opens this as a modal dialog from the list
 * page (`MyCollabListComponent`) — there is no dedicated "create" route
 * in Angular's routing (only `collabs/collab-dashboard` and
 * `collabs/collab-details/:id` are real routes). Matched here as a
 * dialog for the same reason, rather than inventing a route Angular
 * doesn't have.
 */

import * as React from 'react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  Button,
  Input,
  Label,
  Textarea,
  MultiSelect,
  type Option,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@shared/ui';
import { lookUps } from '@shared/ui/constants/look-ups';
import { useSaveCollab } from '@shared/query';
import type { CollabItem } from '@shared/api/src/collaboration';

function getLookupOptions(category: string): Option[] {
  const cat = lookUps.find((l) => l.name === category);
  return (cat?.lookUps ?? []).map((item: any) => ({
    label: item.name,
    value: item.name,
  }));
}

const COLLAB_TYPE_OPTIONS = getLookupOptions('PRODUCTION_TYPE');
const COLLAB_CATEGORY_OPTIONS = getLookupOptions('BUSINESS_INDUSTRY');

const TITLE_MAX = 80;
const DESCRIPTION_MAX = 2000;

interface CollabForm {
  collabTitle: string;
  collabType: string;
  collabCategory: string;
  collabDescription: string;
  collabRoles: string[];
  location: string;
  country: string;
  remoteOpportunity: boolean;
}

const INITIAL: CollabForm = {
  collabTitle: '',
  collabType: '',
  collabCategory: '',
  collabDescription: '',
  collabRoles: [],
  location: '',
  country: '',
  remoteOpportunity: false,
};

export default function CreateCollabDialog({
  open,
  onOpenChange,
  editingCollab,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingCollab?: CollabItem | null;
  onSaved?: () => void;
}) {
  const saveMutation = useSaveCollab();
  const [form, setForm] = React.useState<CollabForm>(INITIAL);
  const [errors, setErrors] = React.useState<
    Partial<Record<keyof CollabForm, string>>
  >({});

  React.useEffect(() => {
    if (open) {
      if (editingCollab) {
        setForm({
          collabTitle: editingCollab.collabTitle ?? '',
          collabType: editingCollab.collabType ?? '',
          collabCategory: editingCollab.collabCategory ?? '',
          collabDescription: editingCollab.collabDescription ?? '',
          collabRoles: editingCollab.collabRoles ?? [],
          location: editingCollab.location ?? '',
          country: editingCollab.country ?? '',
          remoteOpportunity: Boolean(editingCollab.remoteOpportunity),
        });
      } else {
        setForm(INITIAL);
      }
      setErrors({});
    }
  }, [open, editingCollab]);

  const setField = <K extends keyof CollabForm>(
    key: K,
    value: CollabForm[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const errs: typeof errors = {};
    if (!form.collabTitle.trim()) errs.collabTitle = 'Required';
    else if (form.collabTitle.length > TITLE_MAX)
      errs.collabTitle = `Must be ${TITLE_MAX} characters or fewer`;
    if (!form.collabType) errs.collabType = 'Required';
    if (!form.collabCategory) errs.collabCategory = 'Required';
    if (!form.collabDescription.trim()) errs.collabDescription = 'Required';
    if (form.collabRoles.length === 0) errs.collabRoles = 'Add at least one role';
    if (!form.location.trim()) errs.location = 'Required';
    if (!form.country.trim()) errs.country = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      toast('Please fill in the required fields.');
      return;
    }
    try {
      await saveMutation.mutateAsync({
        ...(editingCollab?.id ? { id: editingCollab.id } : {}),
        collabTitle: form.collabTitle,
        collabType: form.collabType,
        collabCategory: form.collabCategory,
        collabDescription: form.collabDescription,
        collabRoles: form.collabRoles,
        location: form.location,
        country: form.country,
        remoteOpportunity: form.remoteOpportunity,
      });
      toast(editingCollab ? 'Collaboration updated' : 'Collaboration posted');
      onOpenChange(false);
      onSaved?.();
    } catch {
      toast('Something went wrong. Please try again.');
    }
  };

  const [roleInput, setRoleInput] = React.useState('');
  const addRole = () => {
    const v = roleInput.trim();
    if (v && !form.collabRoles.includes(v)) {
      setField('collabRoles', [...form.collabRoles, v]);
    }
    setRoleInput('');
  };
  const removeRole = (role: string) =>
    setField(
      'collabRoles',
      form.collabRoles.filter((r) => r !== role),
    );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {editingCollab ? 'Edit Collaboration' : 'Post a Collaboration'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          <div>
            <Label htmlFor="collabTitle">Title *</Label>
            <Input
              id="collabTitle"
              appearance="soft"
              maxLength={TITLE_MAX}
              value={form.collabTitle}
              onChange={(e) => setField('collabTitle', e.target.value)}
            />
            {errors.collabTitle && (
              <p className="mt-1 text-sm text-red-500">{errors.collabTitle}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="collabType">Type *</Label>
              <Select
                value={form.collabType}
                onValueChange={(v) => setField('collabType', v)}>
                <SelectTrigger id="collabType" className="mt-1">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {COLLAB_TYPE_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.collabType && (
                <p className="mt-1 text-sm text-red-500">{errors.collabType}</p>
              )}
            </div>
            <div>
              <Label htmlFor="collabCategory">Category *</Label>
              <Select
                value={form.collabCategory}
                onValueChange={(v) => setField('collabCategory', v)}>
                <SelectTrigger id="collabCategory" className="mt-1">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {COLLAB_CATEGORY_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.collabCategory && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.collabCategory}
                </p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="collabDescription">Description *</Label>
            <Textarea
              id="collabDescription"
              rows={4}
              maxLength={DESCRIPTION_MAX}
              value={form.collabDescription}
              onChange={(e) => setField('collabDescription', e.target.value)}
            />
            {errors.collabDescription && (
              <p className="mt-1 text-sm text-red-500">
                {errors.collabDescription}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="collabRoles">Roles Needed *</Label>
            <div className="mt-1 flex gap-2">
              <Input
                id="collabRoles"
                appearance="soft"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addRole();
                  }
                }}
                placeholder="e.g. Photographer"
              />
              <Button type="button" variant="outline" onClick={addRole}>
                Add
              </Button>
            </div>
            {form.collabRoles.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {form.collabRoles.map((role) => (
                  <span
                    key={role}
                    className="flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs dark:bg-neutral-800">
                    {role}
                    <button
                      type="button"
                      onClick={() => removeRole(role)}
                      className="text-neutral-400 hover:text-red-500">
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
            {errors.collabRoles && (
              <p className="mt-1 text-sm text-red-500">{errors.collabRoles}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                appearance="soft"
                value={form.location}
                onChange={(e) => setField('location', e.target.value)}
              />
              {errors.location && (
                <p className="mt-1 text-sm text-red-500">{errors.location}</p>
              )}
            </div>
            <div>
              <Label htmlFor="country">Country *</Label>
              <Input
                id="country"
                appearance="soft"
                value={form.country}
                onChange={(e) => setField('country', e.target.value)}
              />
              {errors.country && (
                <p className="mt-1 text-sm text-red-500">{errors.country}</p>
              )}
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.remoteOpportunity}
              onChange={(e) => setField('remoteOpportunity', e.target.checked)}
            />
            This is a remote opportunity
          </label>
        </div>

        <DialogFooter className="gap-2 sm:gap-3">
          <DialogClose asChild>
            <Button variant="outline" className="rounded-full px-5">
              Cancel
            </Button>
          </DialogClose>
          <Button
            className="rounded-full px-5"
            disabled={saveMutation.isPending}
            onClick={handleSubmit}>
            {saveMutation.isPending
              ? 'Saving…'
              : editingCollab
                ? 'Save Changes'
                : 'Post Collaboration'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

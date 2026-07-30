import React, { useState } from 'react';
import { useFormContext } from '@/src/context/event-context';
import { Label, Separator } from '@shared/ui';
import SearchBox from '@/src/components/home/Searchbox';
import { UsersRound } from 'lucide-react';

export default function CollaboratorsSection() {
  const { form, setField } = useFormContext();
  const [searchOpen, setSearchOpen] = useState(false);

  const onSelectFromSearch = (user: any) => {
    const existing = form.collaborators ?? [];
    // prevent duplicates by id
    if (!existing.find((c: any) => c.id === user.id)) {
      setField('collaborators', [...existing, user]);
    }
    setSearchOpen(false);
  };

  const onSearchOpenChange = (open: boolean) => setSearchOpen(open);

  const remove = (id: string) => {
    setField(
      'collaborators',
      (form.collaborators ?? []).filter((c: any) => c.id !== id),
    );
  };

  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">Collaborators</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Build your team: Add collaborators to your event.
          </p>
        </div>
        <div className="mt-1">
          <UsersRound size={40} color="gray" />
        </div>
      </div>
      <Separator />

      <div>
        <Label>Add Collaborators</Label>
        <div className="mt-2">
          <SearchBox
            defaultType="COOWNER"
            openSearch={searchOpen}
            setOpenSearch={setSearchOpen}
            placeholder="Add collaborators by name or username"
            onSelectFromSearch={onSelectFromSearch}
            onOpenChange={onSearchOpenChange}
            isMessengerPath
            containerClassName='rounded-sm ml-0'
            wrapperClassName='max-w-full'
          />
        </div>

        {/* selected collaborators chips */}
        <div className="mt-3 flex flex-wrap gap-2">
          {(form.collaborators ?? []).map((c: any) => (
            <div
              key={c.id}
              className="flex items-center gap-2 rounded bg-gray-800 px-3 py-1 text-sm">
              <div>{c.name ?? c.username ?? 'User'}</div>
              <button
                type="button"
                onClick={() => remove(c.id)}
                className="text-xs">
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

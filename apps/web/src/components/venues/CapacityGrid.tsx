import React from 'react';
import CapacityIcon from './CapacityIcon';

export type VenueCapacity = {
  capacities: { label: string; value: string; icon: string }[];
};

export function CapacityGrid({ v }: { v: VenueCapacity }) {
  return (
    <section className="mt-8">
      <h4 className="mb-4 text-lg font-semibold">Capacity</h4>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
        {v.capacities.map((c) => (
          <div key={c.label} className="flex items-center gap-3">
            <div className="rounded-md bg-muted/50 p-2">
              <CapacityIcon name={c.icon} />
            </div>
            <div className="text-sm">
              <div className="font-medium text-foreground">{c.label}</div>
              <div className="text-xs text-neutral-900 dark:text-neutral-100">
                {c.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CapacityGrid;

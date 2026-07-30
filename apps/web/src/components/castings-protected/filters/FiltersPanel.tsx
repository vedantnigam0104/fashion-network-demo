import { type FiltersState } from '@/src/types/castings';
import React from 'react';
import FiltersBody from './FiltersBody';
import FiltersHeader from './FiltersHeader';

function FiltersPanel({
  value,
  onChange,
  onReset,
  onApply,
}: {
  value: FiltersState;
  onChange: (f: FiltersState) => void;
  onReset: () => void;
  onApply: () => void;
}) {
  return (
    <div className="sticky top-20 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-800">
      <FiltersHeader
        title="Filters"
        onReset={onReset}
        onApply={onApply}
        size="md"
        className=""
      />

      <div className="mt-4">
        <FiltersBody value={value} onChange={onChange} />
      </div>
    </div>
  );
}

export default FiltersPanel;

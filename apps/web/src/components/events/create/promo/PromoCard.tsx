import React from 'react';
import { Pencil, Trash } from 'lucide-react';
import { IconButton } from '@shared/ui';

export default function PromoCard({
  promo,
  index,
  onEdit,
  onDelete,
}: {
  promo: any;
  index: number;
  onEdit: (i: number) => void;
  onDelete: (i: number) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-md border p-4 dark:bg-neutral-800">
      <div className="text-sm">
        {promo.code} | {promo.discount ? `${promo.discount}%` : '—'}
      </div>
      <div className="flex items-center gap-3">
        <IconButton
          variant="ghost"
          ariaLabel="edit"
          size="sm"
          onClick={() => onEdit(index)}>
          <Pencil size={16} />
        </IconButton>
        <IconButton
          variant="ghost"
          ariaLabel="delete"
          size="sm"
          onClick={() => onDelete(index)}>
          <Trash size={16} />
        </IconButton>
      </div>
    </div>
  );
}

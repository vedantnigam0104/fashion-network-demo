import { Button } from '@shared/ui';
import React, { Dispatch, SetStateAction, useState } from 'react';

export default function CardList<T extends { id?: number }>(props: {
  items: T[];
  renderCard: (
    item: T,
    index: number,
    onEdit: (i: number) => void,
    onDelete: (i: number) => void,
  ) => React.ReactNode;
  renderForm: (
    item: T | null,
    index: number | null,
    onSave: (val: T) => void,
    onCancel: () => void,
  ) => React.ReactNode;
  onDelete?: (index: number) => void;
  addButtonText?: string;
  emptyPlaceholder?: React.ReactNode;
  adding: boolean;
  setAdding: Dispatch<SetStateAction<boolean>>;
}) {
  const {
    items,
    renderCard,
    renderForm,
    onDelete,
    addButtonText = '+ Add New',
    emptyPlaceholder,
    adding,
    setAdding
  } = props;
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const startAdd = () => {
    setAdding(true);
    setEditingIndex(null);
  };
  const cancel = () => {
    setAdding(false);
    setEditingIndex(null);
  };

  return (
    <div className="space-y-4">
      {items.length === 0 && !adding && editingIndex === null
        ? (emptyPlaceholder ?? null)
        : items.map((it, i) => (
            <div key={it.id ?? i}>
              {editingIndex === i
                ? renderForm(
                    it,
                    i,
                    (v) => {
                      setEditingIndex(null);
                      setAdding(false);
                    },
                    cancel,
                  )
                : renderCard(
                    it,
                    i,
                    (idx) => setEditingIndex(idx),
                    (idx) => {
                      if (onDelete) onDelete(idx);
                    },
                  )}
            </div>
          ))}

      {adding ? (
        <div>{renderForm(null, null, (v) => setAdding(false), cancel)}</div>
      ) : (
        <div>
          <Button
            height="66px"
            variant="outline"
            className="w-full rounded-sm border-dashed"
            onClick={startAdd}>
            {addButtonText}
          </Button>
        </div>
      )}
    </div>
  );
}

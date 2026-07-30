import { Button, Checkbox, Input, Label } from '@shared/ui';
import React, { useState, useEffect } from 'react';
import DateTimePicker from '../event-info/DateTimePicker';

export default function TicketForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: any;
  onSave: (t: any) => void;
  onCancel: () => void;
}) {
  const [local, setLocal] = useState(() => ({
    id: initial?.id ?? 0,
    type: initial?.type ?? 'PAID',
    name: initial?.name ?? '',
    quantity: initial?.quantity ?? 1,
    price: initial?.price ?? 0,
    taxPercent: initial?.taxPercent ?? 0,
    coverFees: initial?.coverFees ?? false,
    salesStartDate: initial?.salesStartDate ?? '',
    salesStartTime: initial?.salesStartTime ?? '12:00 AM',
    salesEndDate: initial?.salesEndDate ?? '',
    salesEndTime: initial?.salesEndTime ?? '12:00 AM',
    active: initial?.active ?? true,
  }));

  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    setLocal((l) => ({ ...l, id: initial?.id ?? l.id }));
  }, [initial]);

  const validate = () => {
    const e: any = {};
    if (!local.name || local.name.trim().length === 0) {
      e.name = 'Name is required';
    }
    if (local.quantity === undefined || local.quantity < 1) {
      e.quantity = 'Enter valid quantity';
    }
    if (
      local.type !== 'FREE' &&
      (local.price === undefined || local.price < 0)
    ) {
      e.price = 'Enter valid price';
    }

    if (!local.salesStartDate) {
      e.salesStartDate = 'Sales Start Date is required';
    }

    if (!local.salesEndDate) {
      e.salesEndDate = 'Sales End Date is required';
    }

    if (!local.salesStartTime) {
      e.salesStartTime = 'Sales Start Time is required';
    }

    if (!local.salesEndTime) {
      e.salesEndTime = 'Sales End Time is required';
    }

    if (local.salesStartDate && local.salesEndDate) {
      const s = new Date(`${local.salesStartDate}T00:00`);
      const ed = new Date(`${local.salesEndDate}T00:00`);
      if (ed < s) e.salesEndDate = 'Sales end cannot be before sales start';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = () => {
    if (local.type === 'FREE' || local.type === 'DONATION') {
      setLocal((prev) => ({ ...prev, taxPercent: 0, price: 0 }));
    }
    if (!validate()) return;
    onSave(local);
  };

  return (
    <div className="space-y-4 rounded-md border p-4 dark:bg-neutral-900">
      <div className="flex gap-4">
        <Button
          variant={local.type === 'PAID' ? 'secondary' : 'outline'}
          className={`rounded-sm px-4 py-1.5 ${local.type === 'PAID' ? 'bg-white text-black' : 'bg-neutral-700 text-white'}`}
          onClick={() => setLocal((s) => ({ ...s, type: 'PAID' }))}>
          Paid
        </Button>
        <Button
          variant={local.type === 'FREE' ? 'secondary' : 'outline'}
          className={`rounded-sm px-4 py-1.5 ${local.type === 'FREE' ? 'bg-white text-black' : 'bg-neutral-700 text-white'}`}
          onClick={() => setLocal((s) => ({ ...s, type: 'FREE' }))}>
          Free
        </Button>
        <Button
          variant={local.type === 'DONATION' ? 'secondary' : 'outline'}
          className={`rounded-sm px-4 py-1.5 ${local.type === 'DONATION' ? 'bg-white text-black' : 'bg-neutral-700 text-white'}`}
          onClick={() => setLocal((s) => ({ ...s, type: 'DONATION' }))}>
          Donation
        </Button>
      </div>

      <div>
        <Label>Name *</Label>
        <Input
          className="bg-white dark:bg-[#242526]"
          value={local.name}
          onChange={(e) => setLocal((l) => ({ ...l, name: e.target.value }))}
          placeholder='Enter ticket name'
          onBlur={() => {
            if (!local.name) {
              setErrors((p: any) => ({ ...p, name: 'Name is required' }));
            } else {
              setErrors((p: any) => ({ ...p, name: null }));
            }
          }}
        />
        {errors.name ? (
          <p className="mt-1 text-sm text-red-500">{errors.name}</p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <Label>Available Quantity</Label>
          <Input
            className="bg-white dark:bg-[#242526]"
            type="number"
            value={String(local.quantity)}
            onChange={(e) =>
              setLocal((l) => ({
                ...l,
                quantity: Number((e.target as HTMLInputElement).value),
              }))
            }
            onBlur={() => {
              if (!local.quantity || local.quantity < 1) {
                setErrors((p: any) => ({
                  ...p,
                  quantity: 'Enter valid quantity',
                }));
              }
            }}
          />
          {errors.quantity ? (
            <p className="mt-1 text-sm text-red-500">{errors.quantity}</p>
          ) : null}
        </div>

        <div>
          {local.type === 'PAID' && (
            <>
              <Label>Price</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">
                  $
                </span>
                <Input
                  className="pl-8 bg-white dark:bg-[#242526]"
                  type="number"
                  value={String(local.price)}
                  onChange={(e) =>
                    setLocal((l) => ({
                      ...l,
                      price: Number((e.target as HTMLInputElement).value),
                    }))
                  }
                  onBlur={() => {
                    if (
                      local.type !== 'FREE' &&
                      (local.price === undefined || local.price < 0)
                    ) {
                      setErrors((p: any) => ({
                        ...p,
                        price: 'Enter valid price',
                      }));
                    }
                  }}
                />
              </div>
              {errors.price ? (
                <p className="mt-1 text-sm text-red-500">{errors.price}</p>
              ) : null}
            </>
          )}
        </div>
      </div>

      <div>
        {local.type === 'PAID' && (
          <>
            <Label>Tax (In Percentage)</Label>
            <div className="relative">
              <Input
                className="pr-10 bg-white dark:bg-[#242526]"
                type="number"
                value={String(local.taxPercent)}
                onChange={(e) =>
                  setLocal((l) => ({
                    ...l,
                    taxPercent: Number((e.target as HTMLInputElement).value),
                  }))
                }
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm">
                %
              </span>
            </div>
          </>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="coverFees"
          checked={!!local.coverFees}
          onCheckedChange={(v) => setLocal((l) => ({ ...l, coverFees: !!v }))}
        />
        <label htmlFor="coverFees" className="text-sm">
          Cover the fees: The ticketing fees will be subtracted from your
          donation amount.
        </label>
      </div>

      <div>
        <Label>Sales Start *</Label>
        <DateTimePicker
          date={local.salesStartDate}
          time={local.salesStartTime}
          onDateChange={(d) => setLocal((l) => ({ ...l, salesStartDate: d }))}
          onTimeChange={(t) => setLocal((l) => ({ ...l, salesStartTime: t }))}
          dateClassName="bg-white dark:bg-[#242526]"
          timeClassName="bg-white dark:bg-[#242526]"
        />
        <div className="flex justify-between">
          {errors.salesStartDate ? (
            <p className="mt-1 text-sm text-red-500">{errors.salesStartDate}</p>
          ) : (
            <div />
          )}
          {errors.salesStartTime ? (
            <p className="ml-4 mt-1 text-sm text-red-500">
              {errors.salesStartTime}
            </p>
          ) : null}
          <div />
        </div>
      </div>

      <div>
        <Label>Sales End *</Label>
        <DateTimePicker
          date={local.salesEndDate}
          time={local.salesEndTime}
          onDateChange={(d) => setLocal((l) => ({ ...l, salesEndDate: d }))}
          onTimeChange={(t) => setLocal((l) => ({ ...l, salesEndTime: t }))}
          dateClassName="bg-white dark:bg-[#242526]"
          timeClassName="bg-white dark:bg-[#242526]"
          fromDate={local.salesStartDate}
        />
        <div className="flex justify-between">
          {errors.salesEndDate ? (
            <p className="mt-1 text-sm text-red-500">{errors.salesEndDate}</p>
          ) : (
            <div />
          )}
          {errors.salesEndTime ? (
            <p className="ml-4 mt-1 text-sm text-red-500">
              {errors.salesEndTime}
            </p>
          ) : null}
          <div />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="ticketActive"
          checked={!!local.active}
          onCheckedChange={(v) => setLocal((l) => ({ ...l, active: !!v }))}
        />
        <label htmlFor="ticketActive" className="text-sm">
          Ticket Active
        </label>
      </div>

      <div className="flex items-center justify-start gap-4 pt-2">
        <Button height="35px" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button height="35px" onClick={save} className="rounded-full">
          Save
        </Button>
      </div>
    </div>
  );
}

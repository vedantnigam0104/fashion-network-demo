import React, { useEffect } from 'react';
import { useFormContext } from '@/src/context/event-context';
import {
  Button,
  Checkbox,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/ui';

type Promo = {
  id: number;
  code: string;
  discountAmount?: number | null;
  discountPercent?: number | null;
  limit?: string;
  applyTo?: string;
  active?: boolean;
  startDate?: string;
  endDate?: string;
  promoLimitValue?: number;
};

export default function PromoForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: Partial<Promo>;
  onSave: (p: Promo) => void;
  onCancel: () => void;
}) {
  const { form, setField, setTouched, setError, errors } = useFormContext();

  // initialize promoDraft in the global form state
  useEffect(() => {
    console.log({initial});
    
    const draft: Promo = {
      id: initial?.id ?? 0,
      code: initial?.code ?? '',
      discountAmount:
        initial?.discountAmount === undefined
          ? null
          : (initial?.discountAmount ?? null),
      discountPercent:
        initial?.discountPercent === undefined
          ? null
          : (initial?.discountPercent ?? null),
      limit: initial?.limit ?? 'UNLIMITED',
      promoLimitValue: initial?.promoLimitValue,
      applyTo: initial?.applyTo ?? '',
      active: initial?.active ?? true,
      startDate: initial?.startDate ?? '',
      endDate: initial?.endDate ?? '',
    };

    setField('promoDraft', draft);
    setField('promoDraftErrors', undefined);
  }, [initial]);

  // helper to update draft fields (typed)
  const updateDraft = <K extends keyof Promo>(key: K, value: Promo[K]) => {
    const current = form.promoDraft ?? ({} as Promo);
    setField('promoDraft', { ...current, [key]: value } as Promo);
    // setError(key as keyof any, undefined);
  };

  // read draft (typed)
  const draft: Promo =
    form.promoDraft ??
    ({
      id: 0,
      code: '',
      discountAmount: null,
      discountPercent: null,
      limit: 'UNLIMITED',
      promoLimitValue: 1,
      applyTo: '',
      active: true,
      startDate: '',
      endDate: '',
    } as Promo);

  const validate = (): boolean => {
    let ok = true;

    // Code name required
    if (!draft.code || draft.code.trim() === '') {
      setError('code', 'Code Name is required');
      ok = false;
    } else {
      setError('code', undefined);
    }

    const hasAmount =
      draft.discountAmount !== null &&
      draft.discountAmount !== undefined &&
      draft.discountAmount !== 0;
    const hasPercent =
      draft.discountPercent !== null &&
      draft.discountPercent !== undefined &&
      draft.discountPercent !== 0;

    if (!hasAmount && !hasPercent) {
      setError('discount', 'Enter discount amount or percentage');
      ok = false;
    } else {
      if (hasAmount && (draft.discountAmount as number) < 0) {
        setError('discount', 'Invalid discount amount');
        ok = false;
      } else if (
        hasPercent &&
        ((draft.discountPercent as number) < 0 ||
          (draft.discountPercent as number) > 100)
      ) {
        setError('discount', 'Invalid discount percentage (0-100)');
        ok = false;
      } else {
        setError('discount', undefined);
      }
    }

    if (!draft.applyTo || draft.applyTo.trim() === '') {
      setError('applyTo', 'Please select where to apply the coupon');
      ok = false;
    } else {
      setError('applyTo', undefined);
    }

    if (draft.limit === 'LIMITED') {
      if (!draft.promoLimitValue || draft.promoLimitValue === 0) {
        setError('promoLimitValue', 'Invalid Promo Limit Quantity');
      }
    }

    return ok;
  };

  const handleSave = () => {
    if (!validate()) return;

    // normalize numbers
    const payload: Promo = {
      ...draft,
      discountAmount:
        draft.discountAmount === null || draft.discountAmount === undefined
          ? null
          : Number(draft.discountAmount),
      discountPercent:
        draft.discountPercent === null || draft.discountPercent === undefined
          ? null
          : Number(draft.discountPercent),
    };

    // write into promos array in the form
    const existing = form.promos ?? [];
    const existingIndex = existing.findIndex((p) => p.id === payload.id);
    let nextPromos: Promo[];
    if (existingIndex >= 0) {
      nextPromos = existing.map((p) => (p.id === payload.id ? payload : p));
    } else {
      nextPromos = [...existing, payload];
    }
    setField('promos', nextPromos);

    // clear draft
    setField('promoDraft', undefined);
    setField('promoDraftErrors', undefined);
    onSave(payload);
  };

  const fieldError = (key: string) => {
    return errors && (errors as any)[key] ? (errors as any)[key] : undefined;
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>Code Name *</Label>
        <Input
          className="bg-white dark:bg-[#242526]"
          value={draft.code ?? ''}
          onChange={(e) => updateDraft('code', e.target.value.toUpperCase())}
          onBlur={() => {
            setTouched('code', true);
            if (!draft.code || draft.code.trim() === '') {
              setError('code', 'Code Name is required');
            } else setError('code', undefined);
          }}
          placeholder="Enter Promo Code Name"
        />
        {fieldError('code') ? (
          <p className="mt-1 text-sm text-red-500">{fieldError('code')}</p>
        ) : null}
      </div>

      <div className="flex justify-between gap-3">
        <div className="w-full">
          <Label>Coupon Use Limit *</Label>
          <Select
            onValueChange={(v) => updateDraft('limit', v)}
            value={draft.limit}>
            <SelectTrigger className="w-full bg-white dark:bg-[#242526]">
              <SelectValue placeholder="UNLIMITED" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="UNLIMITED">UNLIMITED</SelectItem>
              <SelectItem value="LIMITED">LIMITED</SelectItem>
            </SelectContent>
          </Select>
          <p className="mt-1 text-sm text-muted-foreground">
            Coupon code applicable for number of tickets.
          </p>
        </div>
        {draft.limit === 'LIMITED' ? (
          <div className="w-full">
            <Label>Quantity</Label>
            <Input
              className="w-full bg-white dark:bg-[#242526]"
              value={draft.promoLimitValue ?? 1}
              onChange={(e) =>
                updateDraft('promoLimitValue', Number(e.target.value))
              }
              onBlur={() => {
                setTouched('promoLimitValue', true);
                if (!draft.promoLimitValue && draft.limit === 'LIMITED') {
                  setError('promoLimitValue', 'Code Name is required');
                } else setError('promoLimitValue', undefined);
              }}
              placeholder="Quantity"
            />
            {fieldError('Quantity') ? (
              <p className="mt-1 text-sm text-red-500">
                {fieldError('promoLimitValue')}
              </p>
            ) : null}
          </div>
        ) : (
          <div className="w-full"></div>
        )}
      </div>

      <div>
        <Label>Discount Amount *</Label>
        <div className="flex items-center justify-between gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
              $
            </span>
            <Input
              type="number"
              className="bg-white pl-8 dark:bg-[#242526]"
              value={draft.discountAmount ?? ''}
              onChange={(e) =>
                updateDraft(
                  'discountAmount',
                  e.target.value === '' ? null : Number(e.target.value),
                )
              }
              onBlur={() => {
                setTouched('discount', true);
                setError('discount', undefined);
              }}
              placeholder="Enter Discount Amount"
            />
          </div>

          <div className="text-sm text-muted-foreground">OR</div>

          <div className="relative flex-1">
            <Input
              type="number"
              className="bg-white pr-8 dark:bg-[#242526]"
              value={draft.discountPercent ?? ''}
              onChange={(e) =>
                updateDraft(
                  'discountPercent',
                  e.target.value === '' ? null : Number(e.target.value),
                )
              }
              onBlur={() => {
                setTouched('discount', true);
                setError('discount', undefined);
              }}
              placeholder="Enter Discount Percentage"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
              %
            </span>
          </div>
        </div>
        {fieldError('discount') ? (
          <p className="mt-1 text-sm text-red-500">{fieldError('discount')}</p>
        ) : null}
      </div>

      <div>
        <Label>Apply Coupon Code To *</Label>
        <Select
          onValueChange={(v) => updateDraft('applyTo', v)}
          value={draft.applyTo ?? ''}>
          <SelectTrigger className="w-full bg-white dark:bg-[#242526]">
            <SelectValue placeholder="Select Apply Coupon Code to" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL_TICKETS">All Tickets</SelectItem>
            <SelectItem value="NAME">Name</SelectItem>
          </SelectContent>
        </Select>
        {fieldError('applyTo') ? (
          <p className="mt-1 text-sm text-red-500">{fieldError('applyTo')}</p>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="promoActive"
          checked={!!draft.active}
          onCheckedChange={(v) => updateDraft('active', !!v)}
        />
        <label htmlFor="promoActive" className="text-sm">
          Code Active
        </label>
      </div>

      <div className="flex items-center justify-between pt-2">
        <Button
          variant="outline"
          height="35px"
          onClick={() => {
            setField('promoDraft', undefined);
            setField('promoDraftErrors', undefined);
            onCancel();
          }}>
          Cancel
        </Button>

        <Button height="35px" onClick={handleSave} className="rounded-full">
          Save
        </Button>
      </div>
    </div>
  );
}

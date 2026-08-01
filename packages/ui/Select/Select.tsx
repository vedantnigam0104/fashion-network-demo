'use client';

import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
import * as React from 'react';
import { cn } from '../lib/utils';

const Select = SelectPrimitive.Root;
const SelectGroup = SelectPrimitive.Group;
const SelectValue = SelectPrimitive.Value;

/** Optional variant props to mirror <Input> */
type VariantProps = {
  appearance?: 'default' | 'soft' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  state?: 'default' | 'invalid' | 'success' | 'warning';
  radius?: 'sm' | 'md' | 'lg' | 'full';
};

/* ----------------------------- helpers ----------------------------- */

const heightBy = (
  appearance?: VariantProps['appearance'],
  size?: VariantProps['size'],
) => {
  if (appearance === 'soft' && !size) return 'h-[40px]'; // match Input soft default height
  switch (size) {
    case 'sm':
      return 'h-9';
    case 'lg':
      return 'h-14';
    case 'md':
      return 'h-10';
    default:
      return ''; // legacy: leave as-is
  }
};

const radiusBy = (
  radius?: VariantProps['radius'],
  legacyDefault: 'sm' | 'md' = 'md',
) => {
  const map = {
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  } as const;
  return radius ? map[radius] : map[legacyDefault];
};

const stateTokens = (state?: VariantProps['state']) => {
  switch (state) {
    case 'invalid':
      return 'border-red-500 focus-visible:ring-1 focus-visible:ring-red-500';
    case 'success':
      return 'border-emerald-500 focus-visible:ring-1 focus-visible:ring-emerald-500';
    case 'warning':
      return 'border-amber-500 focus-visible:ring-1 focus-visible:ring-amber-500';
    default:
      return '';
  }
};

const triggerTokens = (appearance?: VariantProps['appearance']) => {
  if (appearance === 'soft') {
    return {
      bg: 'bg-neutral-100 dark:bg-neutral-700',
      border: 'border border-transparent',
      padding: 'px-4 py-2',
    };
  }
  if (appearance === 'ghost') {
    return {
      bg: 'bg-transparent',
      border: 'border-0',
      padding: 'px-0 py-0',
    };
  }
  // default / legacy
  return {
    bg: 'bg-background',
    border: '', // legacy trigger has no border
    padding: 'px-3 py-2', // legacy spacing
  };
};

const contentTokens = (appearance?: VariantProps['appearance']) => {
  if (appearance === 'soft') {
    return {
      bg: 'bg-neutral-100 dark:bg-neutral-700',
      text: 'text-foreground',
      border: 'border border-transparent',
      shadow: 'shadow-md',
      paddingViewport: 'p-1',
    };
  }
  if (appearance === 'ghost') {
    return {
      bg: 'bg-transparent',
      text: 'text-foreground',
      border: 'border-0',
      shadow: 'shadow-none',
      paddingViewport: 'p-0',
    };
  }
  // default / legacy popover palette
  return {
    bg: 'bg-popover',
    text: 'text-popover-foreground',
    border: '', // legacy has no explicit border
    shadow: 'shadow-md',
    paddingViewport: 'p-1',
  };
};

const itemTokens = (
  appearance?: VariantProps['appearance'],
  size?: VariantProps['size'],
) => {
  const baseText = appearance === 'soft' ? 'text-foreground' : 'text-[#999999]'; // legacy default tone

  const hoverBg =
    appearance === 'soft'
      ? 'hover:bg-black/5 dark:hover:bg-white/5'
      : 'hover:bg-black/5'; // legacy

  const sizing =
    size === 'sm'
      ? 'py-1 leading-7'
      : size === 'lg'
        ? 'py-2 leading-[34px]'
        : 'py-1.5 leading-[30px]'; // legacy default

  return {
    text: baseText,
    hover: hoverBg,
    sizing,
  };
};

/* --------------------------- SelectTrigger -------------------------- */

type SelectTriggerProps = React.ComponentPropsWithoutRef<
  typeof SelectPrimitive.Trigger
> &
  VariantProps;

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  SelectTriggerProps
>(({ className, children, appearance, size, state, radius, ...props }, ref) => {
  const hasVariant =
    appearance !== undefined ||
    size !== undefined ||
    state !== undefined ||
    radius !== undefined;

  // Legacy base (unchanged for full backward-compat)
  const legacyBase =
    'flex h-10 w-full items-center justify-between rounded-md bg-background px-3 py-2 text-sm ' +
    'ring-offset-background placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed ' +
    'disabled:opacity-50 [&>span]:line-clamp-1';

  if (!hasVariant) {
    return (
      <SelectPrimitive.Trigger
        ref={ref}
        className={cn(legacyBase, className)}
        {...props}>
        {children}
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
    );
  }

  const h = heightBy(appearance, size) || 'h-10';
  const r = radiusBy(radius, 'md');
  const s = stateTokens(state);
  const a = triggerTokens(appearance);

  return (
    <SelectPrimitive.Trigger
      ref={ref}
      className={cn(
        'flex w-full items-center justify-between text-left text-sm ring-offset-background focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1',
        h,
        r,
        a.bg,
        a.border,
        a.padding,
        s,
        className,
      )}
      {...props}>
      {children}
      <SelectPrimitive.Icon asChild>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
});
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

/* --------------------------- SelectContent -------------------------- */

type SelectContentProps = React.ComponentPropsWithoutRef<
  typeof SelectPrimitive.Content
> &
  VariantProps;

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  SelectContentProps
>(
  (
    {
      className,
      children,
      position = 'popper',
      appearance,
      size,
      state,
      radius,
      ...props
    },
    ref,
  ) => {
    const hasVariant =
      appearance !== undefined ||
      size !== undefined ||
      state !== undefined ||
      radius !== undefined;

    if (!hasVariant) {
      // Legacy content (unchanged)
      return (
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            ref={ref}
            className={cn(
              'relative z-[999] max-h-96 min-w-[8rem] overflow-hidden rounded-md bg-popover text-popover-foreground shadow-md ' +
                'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0' +
                'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2' +
                'data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
              position === 'popper' &&
                'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1',
              className,
            )}
            position={position}
            {...props}>
            <SelectScrollUpButton />
            <SelectPrimitive.Viewport
              className={cn(
                'p-1',
                position === 'popper' &&
                  'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]',
              )}>
              {children}
            </SelectPrimitive.Viewport>
            <SelectScrollDownButton />
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      );
    }

    // Variant-aware content
    const r = radiusBy(radius, 'md');
    const a = contentTokens(appearance);
    const s = stateTokens(state); // border color if you opt into state

    return (
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          ref={ref}
          className={cn(
            'relative z-[999] max-h-96 min-w-[8rem] overflow-hidden',
            r,
            a.bg,
            a.text,
            a.border,
            a.shadow,
            // animations (keep legacy)
            'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 ' +
              'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2' +
              'data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
            position === 'popper' &&
              'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1',
            s,
            className,
          )}
          position={position}
          {...props}>
          <SelectScrollUpButton />
          <SelectPrimitive.Viewport
            className={cn(
              a.paddingViewport,
              position === 'popper' &&
                'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]',
            )}>
            {children}
          </SelectPrimitive.Viewport>
          <SelectScrollDownButton />
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    );
  },
);
SelectContent.displayName = SelectPrimitive.Content.displayName;

/* ----------------------------- Label/Item --------------------------- */

type SelectLabelProps = React.ComponentPropsWithoutRef<
  typeof SelectPrimitive.Label
> &
  VariantProps;

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  SelectLabelProps
>(({ className, appearance, radius, ...props }, ref) => {
  const hasVariant = appearance !== undefined || radius !== undefined;
  if (!hasVariant) {
    return (
      <SelectPrimitive.Label
        ref={ref}
        className={cn('text-sm font-semibold', className)}
        {...props}
      />
    );
  }
  const r = radiusBy(radius, 'md'); // mostly irrelevant for label, but keeps parity
  const a = appearance === 'soft' ? 'text-foreground' : 'text-foreground';
  return (
    <SelectPrimitive.Label
      ref={ref}
      className={cn('text-sm font-semibold', r, a, className)}
      {...props}
    />
  );
});
SelectLabel.displayName = SelectPrimitive.Label.displayName;

type SelectItemProps = React.ComponentPropsWithoutRef<
  typeof SelectPrimitive.Item
> &
  VariantProps;

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  SelectItemProps
>(({ className, children, appearance, size, ...props }, ref) => {
  const hasVariant = appearance !== undefined || size !== undefined;

  if (!hasVariant) {
    // Legacy item (unchanged)
    return (
      <SelectPrimitive.Item
        ref={ref}
        className={cn(
          'relative flex w-full select-none items-center rounded-sm py-1.5 pl-8 pr-2 font-sans text-[14px] font-normal ' +
            'leading-[30px] text-[#999999] outline-none hover:cursor-pointer hover:bg-black/5' +
            'focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
          className,
        )}
        {...props}>
        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
          <SelectPrimitive.ItemIndicator>
            <Check className="h-4 w-4" />
          </SelectPrimitive.ItemIndicator>
        </span>
        <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      </SelectPrimitive.Item>
    );
  }

  // Variant-aware item
  const t = itemTokens(appearance, size);

  return (
    <SelectPrimitive.Item
      ref={ref}
      className={cn(
        'relative flex w-full select-none items-center rounded-sm pl-8 pr-2 font-sans text-[14px] font-normal outline-none ' +
          'focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        t.sizing,
        t.text,
        t.hover,
        className,
      )}
      {...props}>
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Check className="h-4 w-4" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
});
SelectItem.displayName = SelectPrimitive.Item.displayName;

type SelectSeparatorProps = React.ComponentPropsWithoutRef<
  typeof SelectPrimitive.Separator
> &
  VariantProps;

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  SelectSeparatorProps
>(({ className, appearance, ...props }, ref) => {
  const hasVariant = appearance !== undefined;
  if (!hasVariant) {
    return (
      <SelectPrimitive.Separator
        ref={ref}
        className={cn('-mx-1 my-1 h-px bg-muted', className)}
        {...props}
      />
    );
  }
  const bg = appearance === 'ghost' ? 'bg-muted/50' : 'bg-muted';
  return (
    <SelectPrimitive.Separator
      ref={ref}
      className={cn('-mx-1 my-1 h-px', bg, className)}
      {...props}
    />
  );
});
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

/* ------------------------------ exports ----------------------------- */

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center', className)}
    {...props}
  />
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn(
      'flex cursor-default items-center justify-center py-1',
      className,
    )}
    {...props}
  />
));
SelectScrollDownButton.displayName =
  SelectPrimitive.ScrollDownButton.displayName;

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};

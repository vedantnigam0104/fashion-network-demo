'use client';

import * as React from 'react';
import { forwardRef } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...i: any[]) => twMerge(clsx(i));

const iconButtonVariants = cva(
  [
    'inline-flex items-center justify-center rounded-full',
    'transition-colors',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400',
    'focus-visible:ring-offset-2 ring-offset-white',
    'dark:ring-offset-neutral-900',
    'disabled:opacity-50 disabled:pointer-events-none',
    'select-none',
  ].join(' '),
  {
    variants: {
      variant: {
        /** Neutral filled with border (default) */
        default:
          'border border-neutral-200 bg-neutral-100 text-neutral-700 hover:bg-neutral-200 ' +
          'dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700',
        /** Borderless transparent (good for icon-only in toolbars) */
        ghost:
          'border border-transparent bg-transparent text-neutral-700 hover:bg-neutral-100 ' +
          'dark:text-neutral-300 dark:hover:bg-neutral-800',
        /** Emphasized / brand */
        primary:
          'border border-transparent bg-rose-600 text-white hover:bg-rose-700 ' +
          'dark:bg-rose-600 dark:hover:bg-rose-700',
        /** Subtle tinted surface */
        soft:
          'border border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100 ' +
          'dark:border-neutral-700 dark:bg-neutral-900/60 dark:text-neutral-200 dark:hover:bg-neutral-800',
        /** Destructive */
        destructive:
          'border border-transparent bg-red-600 text-white hover:bg-red-700 ' +
          'dark:bg-red-600 dark:hover:bg-red-700',
      },
      size: {
        xs: 'h-7 w-7 text-[13px]',
        sm: 'h-8 w-8 text-[14px]',
        md: 'h-10 w-10 text-[15px]',
        lg: 'h-12 w-12 text-[16px]',
      },
      /** Visual pressed styling for toggle buttons (adds data-state attr) */
      pressed: {
        true: 'data-[state=on]:opacity-100',
        false: '',
      },
      /** When loading, we dim content (spinner handled below) */
      loading: {
        true: 'opacity-70',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      pressed: false,
      loading: false,
    },
  },
);

export type IconButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'aria-label'
> &
  VariantProps<typeof iconButtonVariants> & {
    /** Icon or any node to render inside */
    children: React.ReactNode;
    /** Required for icon-only buttons */
    ariaLabel: string;
    /** Render as child (e.g., wrap a Link) while preserving styles */
    asChild?: boolean;
    /** Show a spinner-like state; keeps dimensions stable */
    loading?: boolean;
    /** Toggle state for aria-pressed buttons */
    pressed?: boolean;
  };

/**
 * IconButton
 * - Accessible: requires ariaLabel for icon-only usage
 * - Ref-forwarded
 * - Polymorphic via `asChild`
 * - Variants: size, variant, pressed, loading
 */
const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      children,
      ariaLabel,
      asChild = false,
      variant,
      size,
      className,
      loading = false,
      pressed,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';

    return (
      <Comp
        ref={ref}
        type={type as any}
        aria-label={ariaLabel}
        aria-pressed={pressed}
        data-state={pressed ? 'on' : 'off'}
        disabled={rest.disabled || loading}
        className={cn(
          iconButtonVariants({ variant, size, loading, pressed }),
          className,
        )}
        {...rest}>
        {/* Keep layout stable when loading */}
        <span
          className={cn('grid place-items-center', loading && 'animate-pulse')}
          aria-hidden={loading ? 'true' : undefined}>
          {children}
        </span>
      </Comp>
    );
  },
);

IconButton.displayName = 'IconButton';

export default IconButton;

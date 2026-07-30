'use client';

import { X } from 'lucide-react';
import * as React from 'react';
import { cn } from '../lib/utils';

type ChipProps = {
  children: React.ReactNode;
  className?: string;
  onRemove?: () => void;
  removeAriaLabel?: string;
  size?: 'xs' | 'sm' | 'md';
  variant?: 'default' | 'soft';
  selected?: boolean;
} & React.HTMLAttributes<HTMLSpanElement>;

export default function Chip({
  children,
  className,
  onRemove,
  removeAriaLabel = 'Remove',
  size = 'sm',
  variant = 'default',
  selected = false,
  ...rest
}: ChipProps) {
  const sizeClasses =
    size === 'md'
      ? 'px-3 py-1 text-sm'
      : size === 'xs'
        ? 'px-3 py-1 text-[11px]'
        : 'px-2 py-0.5 text-xs';

  const variantClasses =
    variant === 'soft'
      ? cn(
          'border-0 bg-black/10 font-sans font-medium text-gray-[#050505] hover:bg-[#bfbfbf]',
          'dark:bg-neutral-600 dark:text-neutral-100 dark:hover:bg-neutral-600',
        )
      : cn(
          'border border-neutral-200 bg-neutral-50 text-neutral-700',
          'dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200',
        );

  return (
    <span
      {...rest}
      className={cn(
        'inline-flex items-center rounded-full',
        variantClasses,
        sizeClasses,
        selected && 'ring-2 ring-neutral-400 dark:ring-neutral-300',
        className,
      )}>
      {children}
      {onRemove && (
        <button
          type="button"
          aria-label={removeAriaLabel}
          onClick={onRemove}
          className={cn(
            'ml-1 rounded-full p-0.5 text-neutral-500 hover:bg-neutral-200 hover:text-neutral-900',
            'dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-100',
          )}>
          <X
            className={
              size === 'md'
                ? 'h-3.5 w-3.5'
                : size === 'xs'
                  ? 'h-3 w-3'
                  : 'h-3 w-3'
            }
          />
        </button>
      )}
    </span>
  );
}

import * as React from 'react';
import { cn } from '../lib/utils';

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** default = classic; soft = larger, rounded, gray bg; ghost = transparent */
  appearance?: 'default' | 'soft' | 'ghost';
  addonLeft?: React.ReactNode;
  addonRight?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';

  /** Optional visual state */
  state?: 'default' | 'invalid' | 'success' | 'warning';
  /** Optional radius override */
  radius?: 'sm' | 'md' | 'lg' | 'full';

  /** Fine-grained class hooks */
  wrapperClassName?: string;
  inputClassName?: string;
  addonLeftClassName?: string;
  addonRightClassName?: string;

  /** Safety switch: keep legacy grouped look even if appearance is set */
  forceLegacyGrouped?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      wrapperClassName,
      inputClassName,
      addonLeftClassName,
      addonRightClassName,
      appearance = 'default',
      addonLeft,
      addonRight,
      size,
      state = 'default',
      radius,
      forceLegacyGrouped = false,
      ...props
    },
    ref,
  ) => {
    /** Base */
    const base =
      'block w-full border bg-background text-sm transition-shadow focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50';

    /** State tokens */
    const stateTokens = {
      default: 'border-input focus-visible:ring-ring',
      invalid: 'border-red-500 focus-visible:ring-red-500',
      success: 'border-emerald-500 focus-visible:ring-emerald-500',
      warning: 'border-amber-500 focus-visible:ring-amber-500',
    } as const;

    /** Radius */
    const radiusTokens = {
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      full: 'rounded-full',
    } as const;

    /** Single-input variants */
    const softSingle =
      'h-[40px] border-transparent font-inter bg-neutral-100 px-4 py-2 text-[13px] font-medium text-neutral-900 placeholder:text-neutral-400 dark:bg-neutral-700 dark:text-neutral-100 dark:placeholder:text-neutral-400 focus-visible:ring-0';
    const defaultSingle = 'h-10 px-3 py-2';
    const ghostSingle =
      'h-8 border-0 bg-transparent px-0 py-0 placeholder:text-muted-foreground focus-visible:ring-0';

    /** Grouped height */
    const groupedHeight =
      appearance === 'soft' && !size
        ? 'h-[40px]'
        : size === 'lg'
          ? 'h-14'
          : size === 'sm'
            ? 'h-9'
            : 'h-11';

    /** Grouped tokens
     * NOTE: default.wrapper uses legacy muted background to preserve old look.
     */
    const groupedTokens = {
      default: {
        wrapper: 'border bg-muted/30 dark:bg-neutral-900/40',
        inputPadding: 'px-4',
        inputText: 'text-foreground placeholder:text-muted-foreground/60',
        addonBg: 'bg-muted/50 dark:bg-neutral-800/60',
        addonText: 'text-muted-foreground/90 dark:text-neutral-300',
        defaultRadius: 'rounded-sm',
      },
      soft: {
        wrapper: 'border border-transparent bg-neutral-100 dark:bg-neutral-700',
        inputPadding: 'px-4',
        inputText:
          'text-neutral-900 placeholder:text-neutral-400 dark:text-neutral-100 dark:placeholder:text-neutral-400',
        addonBg: 'bg-neutral-100 dark:bg-neutral-700',
        addonText: 'text-neutral-700 dark:text-neutral-200',
        defaultRadius: 'rounded-sm',
      },
      ghost: {
        wrapper: 'border-0 bg-transparent',
        inputPadding: 'px-0',
        inputText: 'text-foreground placeholder:text-muted-foreground',
        addonBg: 'bg-transparent',
        addonText: 'text-muted-foreground',
        defaultRadius: 'rounded-sm',
      },
    } as const;

    const radiusClass = radius ? radiusTokens[radius] : undefined;

    /** In grouped mode, allow an explicit legacy lock if needed */
    const effectiveAppearance =
      forceLegacyGrouped && (addonLeft || addonRight) ? 'default' : appearance;

    if (addonLeft || addonRight) {
      const t = groupedTokens[effectiveAppearance];

      // Extract only the border-* class from state for wrapper (to avoid ring on wrapper)
      const wrapperBorderClass = stateTokens[state]
        .split(' ')
        .find((c) => c.startsWith('border-'));

      return (
        <div
          className={cn(
            'flex w-full items-stretch overflow-hidden',
            t.wrapper,
            wrapperBorderClass,
            radiusClass ?? t.defaultRadius,
            wrapperClassName,
            className,
          )}>
          {addonLeft ? (
            <span
              className={cn(
                'inline-flex items-center whitespace-nowrap px-4 text-base font-semibold',
                groupedHeight,
                t.addonBg,
                t.addonText,
                addonLeftClassName,
              )}>
              {addonLeft}
            </span>
          ) : null}

          <input
            ref={ref}
            className={cn(
              base,
              stateTokens[state],
              'flex-1 border-0 bg-transparent outline-none ring-0 focus-visible:ring-0',
              groupedHeight,
              'rounded-none',
              t.inputPadding,
              t.inputText,
              inputClassName,
            )}
            {...props}
          />

          {addonRight ? (
            <span
              className={cn(
                'inline-flex items-center whitespace-nowrap px-3 text-sm',
                groupedHeight,
                t.addonBg,
                t.addonText,
                addonRightClassName,
              )}>
              {addonRight}
            </span>
          ) : null}
        </div>
      );
    }

    // Single input
    const singleVariant =
      appearance === 'soft'
        ? softSingle
        : appearance === 'ghost'
          ? ghostSingle
          : defaultSingle;

    const singleDefaultRadius =
      appearance === 'soft' ? radiusTokens.md : radiusTokens.sm;

    return (
      <input
        ref={ref}
        className={cn(
          base,
          stateTokens[state],
          singleVariant,
          radiusClass ?? singleDefaultRadius,
          inputClassName,
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = 'Input';
export { Input };

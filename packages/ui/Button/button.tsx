// button.tsx
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '../lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-wide transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:hover:scale-100 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        // Global design-system redesign (matches Project A / ThreadWire):
        // gold accent for the app's main call-to-action color, replacing
        // the previous red gradient. This is the default variant, used
        // as the primary action across nearly every page in the app.
        primary: 'bg-[#D4AF37] text-neutral-900 shadow-sm hover:bg-[#c4a030] hover:shadow-md',
        secondary:
          'border border-neutral-300 bg-white text-neutral-900 hover:border-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-transparent dark:text-white dark:hover:bg-neutral-800',
        ghost: 'bg-transparent text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800',
        black: 'bg-neutral-900 text-white shadow-sm hover:bg-neutral-800 hover:shadow-md dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200',
        gray: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700',
        outline:
          'border bg-transparent border-neutral-300 text-neutral-900 hover:border-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800',
      },
      size: {
        default: 'px-6 text-sm',
        sm: 'px-4 text-sm',
        lg: 'px-8 text-base',
        xl: 'px-8 text-base', // alias to lg
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  lineHeight?: string;
  height?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      lineHeight,
      height,
      style,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';

    const combinedStyle = {
      ...style,
      ...(lineHeight && { lineHeight }),
      ...(height && { height }),
    };

    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        style={combinedStyle}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export default Button;

export const getButtonClasses = (
  opts?: VariantProps<typeof buttonVariants> & { className?: string },
) => {
  const { className, ...rest } = opts ?? {};
  return cn(buttonVariants(rest), className);
};

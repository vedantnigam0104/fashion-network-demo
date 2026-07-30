import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '../lib/utils';

const spinnerVariants = cva(
  'inline-block animate-spin rounded-full border-2 border-solid border-current border-r-transparent align-[-0.125em]', // base styles
  {
    variants: {
      size: {
        sm: 'h-4 w-4 border-2',
        md: 'h-6 w-6 border-2',
        lg: 'h-8 w-8 border-4',
        xl: 'h-12 w-12 border-4',
      },
      color: {
        primary: 'text-red-600',
        secondary: 'text-gray-600',
        white: 'text-white',
        black: 'text-black',
      },
      speed: {
        slow: 'animate-[spin_2s_linear_infinite]',
        normal: 'animate-spin',
        fast: 'animate-[spin_0.5s_linear_infinite]',
      },
    },
    defaultVariants: {
      size: 'md',
      color: 'primary',
      speed: 'normal',
    },
  },
);

export interface SpinnerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof spinnerVariants> {}

const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ className, size, color, speed, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(spinnerVariants({ size, color, speed, className }))}
        role="status"
        {...props}
      />
    );
  },
);

Spinner.displayName = 'Spinner';
export default Spinner;

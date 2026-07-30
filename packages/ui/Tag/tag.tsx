import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '../lib/utils';

const tagVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors px-4 py-1 bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100',
  {
    variants: {
      variant: {
        default:
          'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100',
        success:
          'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100',
        warning:
          'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100',
        error: 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100',
      },
      size: {
        sm: 'px-3 py-0.5 text-xs',
        md: 'px-4 py-1 text-sm',
        lg: 'px-5 py-1.5 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
);

export interface TagProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tagVariants> {
  asChild?: boolean;
}

const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'span';
    return (
      <Comp
        className={cn(tagVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Tag.displayName = 'Tag';

export default Tag;

// Public helper for non-Tag elements
export const getTagClasses = (
  opts?: VariantProps<typeof tagVariants> & { className?: string },
) => {
  const { className, ...rest } = opts ?? {};
  return cn(tagVariants(rest as VariantProps<typeof tagVariants>), className);
};

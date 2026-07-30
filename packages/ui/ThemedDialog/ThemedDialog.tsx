'use client';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import * as React from 'react';
import { cn } from '@/lib/utils';

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]',
      'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

type DialogVariant = 'default' | 'fullscreen';

type ContentBaseProps = React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Content
>;

type DialogContentProps = ContentBaseProps & {
  /** Size override, default "md" (660px) – used for variant="default" */
  size?: 'sm' | 'md' | 'lg';
  /** Show/hide the top-right close button (hidden by default) */
  showClose?: boolean;
  /** choose centered modal (default) or full-screen sheet */
  variant?: DialogVariant;

  /** Optional styling hooks for the close button (keeps BC) */
  closeButtonClassName?: string;
  closeIconClassName?: string;
};

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(
  (
    {
      className,
      children,
      size = 'md',
      showClose = false,
      variant = 'default',
      closeButtonClassName,
      closeIconClassName,
      ...props
    },
    ref,
  ) => {
    const width =
      size === 'sm' ? 'w-[560px]' : size === 'lg' ? 'w-[920px]' : 'w-[660px]';

    const defaultClasses = cn(
      'fixed left-1/2 top-1/2 z-[50] -translate-x-1/2 -translate-y-1/2',
      `${width} max-w-[92vw]`,
      // THEME-CORRECT SURFACE + TEXT
      'rounded-lg border p-0 shadow-2xl outline-none',
      'border-black/5 bg-white text-foreground dark:border-white/10 dark:bg-neutral-800',
      // transitions
      'duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out',
      'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
    );

    const fullscreenClasses = cn(
      'fixed inset-0 z-[50] h-dvh w-dvw grid grid-rows-[auto_auto,1fr]',
      'rounded-none p-0 outline-none',
      'left-0 top-0 translate-x-0 translate-y-0 transform-none',
      'bg-white text-foreground dark:bg-neutral-800',
      'border-0 shadow-2xl',
      'data-[state=open]:animate-none data-[state=closed]:animate-none',
    );

    return (
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
          ref={ref}
          className={cn(
            variant === 'fullscreen' ? fullscreenClasses : defaultClasses,
            className,
          )}
          {...props}>
          {children}

          {showClose && (
            <DialogPrimitive.Close
              aria-label="Close"
              className={cn(
                // placement + hit area
                'absolute right-3.5 top-3.5 inline-flex items-center justify-center rounded-md',
                'h-8 w-8',
                // THEME-AWARE COLOR & STATES
                'text-foreground/70 hover:text-foreground',
                // focus ring follows app tokens
                'ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                // subtle hover bg for visibility on light & dark
                'hover:bg-black/5 dark:hover:bg-white/10',
                'transition-colors',
                closeButtonClassName,
              )}>
              <X className={cn('h-5 w-5', closeIconClassName)} />
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Content>
      </DialogPortal>
    );
  },
);
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col space-y-1.5 border-b border-[#CED0D4] px-6 py-[18px] dark:border-neutral-700',
      className,
    )}
    {...props}
  />
);
DialogHeader.displayName = 'DialogHeader';

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex flex-row sm:space-x-2', className)} {...props} />
);
DialogFooter.displayName = 'DialogFooter';

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('text-lg font-medium tracking-tight', className)}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-sm text-neutral-500 dark:text-neutral-400', className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

const DialogSeparator = (props: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'h-px w-full bg-[#CED0D4] dark:bg-neutral-700/60',
      props.className,
    )}
    {...props}
  />
);

export {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogClose,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogSeparator,
};

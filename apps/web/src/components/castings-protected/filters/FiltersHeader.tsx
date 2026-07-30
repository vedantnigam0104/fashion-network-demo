'use client';

import { Button } from '@shared/ui';
import { cn } from '@shared/ui/lib/utils';

type Size = 'sm' | 'md';

export interface FiltersHeaderProps {
  title?: string;
  onReset: () => void;
  onApply: () => void;
  size?: Size;
  className?: string;
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-[34px] px-3 text-sm',
  md: 'h-[38px] px-4 text-sm',
};

export default function FiltersHeader({
  title,
  onReset,
  onApply,
  size = 'md',
  className,
}: FiltersHeaderProps) {
  return (
    <div className={cn('flex items-center justify-between', className)}>
      <div className="min-w-0">
        {title ? (
          <h3 className="truncate text-2xl font-bold">{title}</h3>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          className={cn(sizeClasses[size])}
          onClick={onReset}>
          Reset
        </Button>
        <Button className={cn(sizeClasses[size])} onClick={onApply}>
          Apply
        </Button>
      </div>
    </div>
  );
}

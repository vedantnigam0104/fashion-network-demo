import React from 'react';

export function IconText({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <div className="text-muted-foregr ound h-5 w-5 dark:text-neutral-500">
        {icon}
      </div>
      <div className="text-neutral-900 dark:text-neutral-100">{children}</div>
    </div>
  );
}

export default IconText;

import { type PropsWithChildren } from 'react';

export default function CustomCard({ children }: PropsWithChildren) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
      {children}
    </div>
  );
}

export function CardHeader({ children }: PropsWithChildren) {
  return (
    <div className="flex items-center justify-between p-4">{children}</div>
  );
}
export function CardBody({ children }: PropsWithChildren) {
  return <div className="p-4 pt-0">{children}</div>;
}

import LockerSidebar from './LockerSidebar';

export default function LockerPageShell({
  title,
  usedBytes,
  children,
}: {
  title: string;
  usedBytes: number;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 text-neutral-900 dark:text-neutral-100 md:px-0">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[220px_1fr]">
        <aside>
          <LockerSidebar usedBytes={usedBytes} />
        </aside>
        <section>
          <h1 className="mb-6 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
          {children}
        </section>
      </div>
    </div>
  );
}

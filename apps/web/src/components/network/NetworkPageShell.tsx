import NetworkTabs from './NetworkTabs';

export default function NetworkPageShell({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 text-neutral-900 dark:text-neutral-100 md:px-0">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[220px_1fr]">
        <aside>
          <NetworkTabs />
        </aside>
        <section>
          {title && <h1 className="mb-4 text-xl font-semibold">{title}</h1>}
          {children}
        </section>
      </div>
    </div>
  );
}

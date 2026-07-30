/**
 * NoDataFound — React port of `shared/no-data-found.component`, used for
 * the Network section's genuinely-not-built-yet tabs (Contacts, Groups,
 * Events). Confirmed these are permanent "coming soon" placeholders in
 * Angular itself, not features this port is skipping — same copy, same
 * intent, ported faithfully.
 */
export default function NoDataFound({
  title,
  subtitle,
  content,
}: {
  title: string;
  subtitle: string;
  content?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-neutral-300 px-6 py-16 text-center dark:border-neutral-700">
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
        {title}
      </h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{subtitle}</p>
      {content && (
        <p className="mt-4 max-w-md text-xs text-muted-foreground">
          {content}
        </p>
      )}
    </div>
  );
}

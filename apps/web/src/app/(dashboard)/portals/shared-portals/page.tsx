import PortalSidebar from '@/src/components/business-portal/PortalSidebar';

/**
 * Portals shared with me
 *
 * NOTE on scope: Angular's `shared-portals.component.html` is entirely
 * hardcoded — a heading that literally says "My Public Drafts (2)" (a
 * copy-paste leftover, mislabeled for what's supposed to be the "shared"
 * view) followed by two static fake entries ("Belle Beauty",
 * "KHM Creative Arts") with no service calls anywhere in the component.
 * There's no real "portal sharing" concept in the API layer to build a
 * working version against. Ported honestly as an empty state rather
 * than reproducing fabricated data — same treatment as Network's
 * Contacts/Groups/Events and Profile's network tab.
 */
export default function SharedPortalsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 text-neutral-900 dark:text-neutral-100 md:px-0">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[220px_1fr]">
        <aside>
          <PortalSidebar />
        </aside>
        <section>
          <h1 className="mb-4 text-2xl font-semibold tracking-tight md:text-3xl">Portals shared with me</h1>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 px-6 py-16 text-center dark:border-neutral-700">
            <h3 className="text-lg font-semibold">Nothing here yet</h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Portals other businesses share with you will show up here.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

'use client';

/**
 * Profile-scoped Network tab
 *
 * React port of `profile/portfolio-network/portfolio-network.component`.
 *
 * IMPORTANT — scope finding: this entire Angular page is hardcoded mock
 * content. The component fetches `profileData` but never actually renders
 * it; the "Tailors" / "Models" network groups, the "Network size: 29",
 * "Locations: 18", and the repeated "Maria" user card are all static
 * markup with zero data binding. Its three action dialogs
 * (`create-new-network`, `invite-to-network`, `request-network-share`)
 * are 49/19/18 lines respectively with no service calls at all.
 *
 * This is NOT a real, working feature in Angular — same situation as the
 * Network module's Contacts/Groups/Events tabs. Rather than invent a
 * fake "talent groups" backend concept that doesn't exist anywhere in
 * the API layer, this ports it honestly as a real empty-state page with
 * the same entry points, clearly communicating that the feature isn't
 * built yet rather than showing fabricated group data.
 */

import { toast } from 'sonner';
import { Button } from '@shared/ui';
import { Users } from 'lucide-react';

export default function ProfileNetworkPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 text-neutral-900 dark:text-neutral-100 md:px-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Network</h1>
        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              toast("Creating custom talent networks isn't available yet.")
            }>
            Create New Network
          </Button>
          <Button
            type="button"
            variant="black"
            onClick={() =>
              toast("Inviting to a network isn't available yet.")
            }>
            Invite to Network
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-neutral-300 px-6 py-16 text-center dark:border-neutral-700">
        <Users className="mb-4 h-10 w-10 text-neutral-400" />
        <h2 className="text-lg font-semibold">
          Start building your first network
        </h2>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Create a new network, add and organize talent to show off your
          network!
        </p>
      </div>
    </div>
  );
}

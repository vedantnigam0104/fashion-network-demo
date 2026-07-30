'use client';

import * as React from 'react';
import InviteOtherModal from '../home/Modal/InviteOtherModal';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSend?: (emails: string[]) => void;
}

export default function InviteCollaboratorDialog({
  open,
  onOpenChange,
  onSend,
}: Props) {
  return (
    <InviteOtherModal
      open={open}
      onOpenChange={onOpenChange}
      onSend={onSend}
      title="Invite Collaborator"
      showCopyLink={false}
      primaryLabel="Send"
    />
  );
}

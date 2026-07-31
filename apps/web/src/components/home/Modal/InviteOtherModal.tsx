// InviteOtherModal.tsx (updated)

'use client';
import * as React from 'react';
import { useShareViaEmail } from '@shared/query';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogSeparator,
} from '@shared/ui/ThemedDialog';
import { Button } from '@shared/ui/Button';
import { Copy, CheckCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EmailChipsInput } from '@shared/ui';

interface InviteOtherModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  inviteLink?: string;
  onSend?: (emails: string[]) => void;
  userId?: number;
  title?: string;
  showCopyLink?: boolean;
  primaryLabel?: string;
}

export default function InviteOtherModal({
  open,
  onOpenChange,
  inviteLink,
  onSend,
  userId,
  title = 'Invite to THREADWIRE',
  showCopyLink = true,
  primaryLabel = 'Send',
}: InviteOtherModalProps) {
  const [emails, setEmails] = React.useState<string[]>([]);
  const [copied, setCopied] = React.useState(false);

  const { mutate: shareViaEmail, isPending: isSharing } = useShareViaEmail();

  const copyLink = async () => {
    if (!inviteLink) {
      return;
    }
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (err) {
      console.error(err);
    }
  };

  const doSend = () => {
    if (!emails.length) {
      return;
    }

    // If userId is not provided, we still attempt the call with 0; ideally pass it from parent
    const uid = typeof userId === 'number' ? userId : 0;

    shareViaEmail(
      {
        userEmails: emails,
        subject: 'Share',
        message: `Hi there,\n${inviteLink ? `\n${inviteLink}` : ''}`,
        messageType: 'Invite',
        redirectUrl: inviteLink || '',
        redirectId: '',
        shortUrl: '',
        userId: uid,
      },
      {
        onSuccess: () => {
          onSend?.(emails);
          onOpenChange(false);
          setEmails([]);
          setCopied(false);
        },
        onError: (err) => {
          console.error('Share via email failed', err);
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md" showClose={false}>
        {/* Header */}
        <DialogHeader className="px-6 py-4">
          <DialogTitle className="text-neutral-900 dark:text-neutral-100">
            {title}
          </DialogTitle>
        </DialogHeader>

        <DialogSeparator />

        {/* Body */}
        <div className="p-6 pb-4">
          <EmailChipsInput
            value={emails}
            onChange={setEmails}
            placeholder="Enter Email"
            inputId="invite-email-input"
            invalidHelper={(t: string) => `${t} is not a valid email.`}
          />

          {showCopyLink && (
            <button
              type="button"
              onClick={copyLink}
              className={cn(
                'mt-3 inline-flex items-center gap-2 rounded-lg py-2 pe-3 text-sm font-medium',
                'text-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-800',
              )}>
              <div className="flex items-center gap-3">
                {copied ? (
                  <CheckCheck className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? 'Copied' : 'Copy Invite Link'}
              </div>
            </button>
          )}
        </div>

        <DialogSeparator />

        {/* Footer */}
        <DialogFooter className="flex flex-row items-center gap-2 px-6 py-3">
          <Button
            className="h-[38px] min-w-[100px] px-6 text-sm"
            variant="black"
            onClick={doSend}
            disabled={!emails.length || isSharing}>
            {isSharing ? 'Sending…' : 'Send'}
          </Button>
          <Button
            variant="outline"
            className="h-[38px] min-w-[100px] px-6 text-sm"
            onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

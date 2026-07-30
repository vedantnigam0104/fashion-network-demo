import { IconButton, Input } from '@shared/ui';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@shared/ui/Dialog';
import { Label } from '@shared/ui/Label/Label';
import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface ProfileShareDialogProps {
  isOpen: boolean;
  onClose: () => void;
  firstName?: string;
  lastName?: string;
  userName: string;
}

const ProfileShareDialog = ({
  isOpen,
  onClose,
  firstName = '',
  lastName = '',
  userName,
}: ProfileShareDialogProps) => {
  const [copied, setCopied] = useState(false);

  // Generate the profile URL
  const profileUrl = `${window.location.origin}/${userName}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const displayName =
    [firstName, lastName].filter(Boolean).join(' ').trim() || userName;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] bg-white px-0 py-0 dark:bg-neutral-800 sm:max-w-[560px]">
        {/* Header */}
        <DialogHeader className="flex-shrink-0 border-b border-[#CED0D4] px-4 py-3 dark:border-neutral-800 sm:px-6 sm:py-[18px]">
          <DialogTitle className="text-left text-base font-medium text-gray-900 dark:text-neutral-100 sm:text-lg">
            {displayName}
          </DialogTitle>
        </DialogHeader>

        {/* Body */}
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 sm:gap-5 sm:p-6">
          <div className="space-y-2">
            <Label className="text-sm font-normal text-[#050505] dark:text-neutral-200">
              Profile link
            </Label>
            <div className="flex items-center gap-2">
              <Input
                readOnly
                value={profileUrl}
                appearance="soft"
                className="flex-1 hover:cursor-pointer focus:outline-none focus:ring-0"
                onClick={() => window.open(profileUrl, '_blank')}
                onFocus={(e) => e.target.blur()}
              />
              <IconButton
                ariaLabel="Copy profile link"
                onClick={handleCopy}
                variant="ghost">
                {copied ? (
                  <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </IconButton>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProfileShareDialog;

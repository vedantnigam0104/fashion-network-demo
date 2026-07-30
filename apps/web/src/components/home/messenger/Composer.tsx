'use client';

/**
 * Composer
 *
 * Previously: the attach (paperclip) button had a literal
 * `// implement attachment later` comment and did nothing — confirmed
 * missing in the audit, matching Angular's real `send-image` dialog
 * (used from `messenger-dashboard.component.ts`) which this port never
 * had an equivalent for. Now uploads a real image via the existing
 * generic upload endpoint and sends it as an `IMAGE` message type,
 * which `Conversation.tsx` now renders as an inline image bubble
 * instead of plain text.
 */

import React, { useRef, useState } from 'react';
import { Paperclip, Send, Loader2 } from 'lucide-react';
import { IconButton, Input } from '@shared/ui';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@shared/ui/Tooltip/tooltip';
import { useUploadBanner } from '@shared/query';
import { toast } from 'sonner';

export const Composer: React.FC<{
  onSend?: (text: string) => void;
  onSendImage?: (url: string) => void;
}> = ({ onSend, onSendImage }) => {
  const [text, setText] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadMutation = useUploadBanner();

  const sendIfValid = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend?.(trimmed);
    setText('');
  };

  const handleAttachClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = async (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image')) {
      toast('Only image attachments are supported right now.');
      return;
    }
    setUploading(true);
    try {
      const res = await uploadMutation.mutateAsync({
        file,
        path: 'messenger',
        mediaType: 'IMAGE',
      });
      if (res.result?.url) {
        onSendImage?.(res.result.url);
      } else {
        toast('Upload failed. Please try again.');
      }
    } catch {
      toast('Upload failed. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="border-t-2 border-gray-200 p-3 mb-3 lg:mb-0 dark:border-gray-800">
      <div className="flex items-center gap-3">
        <IconButton
          ariaLabel="attach"
          onClick={handleAttachClick}
          disabled={uploading}
          className="rounded-full p-2">
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin text-gray-500" />
          ) : (
            <Paperclip className="h-5 w-5 text-gray-500" />
          )}
        </IconButton>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => handleFileSelected(e.target.files?.[0] ?? null)}
        />

        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendIfValid();
            }
          }}
          className="flex-1 rounded-full border border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-neutral-800"
          placeholder="Type your message..."
        />
        <Tooltip>
          <TooltipTrigger>
            <IconButton
              ariaLabel="send"
              onClick={() => {
                sendIfValid();
              }}
              className={`flex h-10 w-10 items-center justify-center rounded-full ${text.trim() ? 'bg-black text-white hover:bg-gray-700 dark:bg-neutral-50 dark:text-black' : 'pointer-events-none bg-neutral-200 text-neutral-400'}`}>
              <Send className="h-4 w-4" />
            </IconButton>
          </TooltipTrigger>
          <TooltipContent>Send Message</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
};

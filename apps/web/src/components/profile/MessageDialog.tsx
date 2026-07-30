import { useWebSocket } from '@/src/app/hooks/useWebSocket';
import { useGetUserData } from '@shared/query';
import { Button } from '@shared/ui';
import { X } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { toast } from 'sonner';

interface MessageDialogProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  displayName: string;
  profileImage?: string;
  designation?: string;
}

const MessageDialog = ({
  isOpen,
  onClose,
  userName,
  displayName,
  profileImage,
  designation,
}: MessageDialogProps) => {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Get user data to get the recipient ID
  const { data: userData } = useGetUserData(userName);
  const recipientId = userData?.result?.id;

  // WebSocket connection
  const SOCKET_URL =
    'wss://msg-api.trendsapio.com//api/msg/ws/323/pm3ervhk/websocket';
  const { send: sendViaSocket, status } = useWebSocket({ url: SOCKET_URL });

  // Get current user ID from cookie
  const getCurrentUserId = () => {
    try {
      if (typeof document === 'undefined') return null;
      const match = document.cookie.match(
        new RegExp('(?:^|; )' + 'UserToken' + '=([^;]*)'),
      );
      if (!match) return null;
      const raw = match[1] ? decodeURIComponent(match[1]) : '';
      if (!raw) return null;
      let parsed: any;
      try {
        parsed = JSON.parse(raw);
      } catch {
        return null;
      }
      const id = parsed?.result?.id ?? parsed?.id ?? null;
      if (typeof id === 'number') return id;
      if (typeof id === 'string' && /^\d+$/.test(id)) return Number(id);
      return null;
    } catch {
      return null;
    }
  };

  const currentUserId = getCurrentUserId();

  // Build STOMP frame for sending messages
  const buildSendFrame = (destination: string, bodyObj: any) => {
    const body = JSON.stringify(bodyObj);
    const encoder = new TextEncoder();
    const contentLength = encoder.encode(body).length;
    return `SEND\ndestination:${destination}\ncontent-length:${contentLength}\n\n${body}\u0000`;
  };

  const handleSend = async () => {
    if (!message.trim() || isSending) return;

    if (!currentUserId) {
      console.warn('Cannot send message - missing current user ID');
      toast('Please log in to send messages', {
        position: 'bottom-center',
        duration: 3000,
        style: {
          backgroundColor: '#f59e0b',
          color: 'white',
          border: 'none',
        },
      });
      return;
    }

    if (!recipientId) {
      console.warn('Cannot send message - missing recipient ID');
      toast('Unable to send message. Please try again.', {
        position: 'bottom-center',
        duration: 3000,
        style: {
          backgroundColor: '#f59e0b',
          color: 'white',
          border: 'none',
        },
      });
      return;
    }

    setIsSending(true);

    try {
      const body = {
        senderId: currentUserId,
        recipientId: recipientId,
        subject: '',
        userContactId: null,
        message: message.trim(),
        messageType: 'TEXT',
        metaData: null,
      };

      const destination = '/app/message';
      const frame = buildSendFrame(destination, body);

      // Send via WebSocket
      sendViaSocket(frame);

      console.log('Message sent successfully:', body);

      // Clear message
      setMessage('');

      // Show success toast
      toast('Message sent successfully', {
        position: 'bottom-center',
        duration: 3000,
        style: {
          backgroundColor: '#10b981',
          color: 'white',
          border: 'none',
        },
      });
    } catch (error) {
      console.error('Failed to send message:', error);

      // Show error toast
      toast('Failed to send message', {
        position: 'bottom-center',
        duration: 4000,
        style: {
          backgroundColor: '#ef4444',
          color: 'white',
          border: 'none',
        },
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!message.trim() || isSending || !recipientId || status !== 'OPEN') {
        return;
      }
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/20 md:hidden"
        onClick={onClose}
      />

      {/* Dialog */}
      <div
        className={`fixed z-50 rounded-lg border border-neutral-200 bg-white shadow-2xl transition-all duration-300 ease-out dark:border-neutral-700 dark:bg-neutral-800 ${
          isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        } /* Mobile: Full screen from bottom */ /* Desktop: Bottom-right chat bubble */ bottom-0 left-0 right-0 md:left-auto md:top-auto md:max-h-[100%] md:w-[1000px]`}>
        {/* Header */}
        <div className="flex items-center justify-between px-[15px] pt-[15px]">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            New message
          </h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-300">
            <X size={20} />
          </button>
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3 border-b border-neutral-200 px-[15px] pb-[15px] pt-[10px] dark:border-neutral-700">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-200 shadow-inner dark:bg-neutral-700">
            {profileImage ? (
              <Image
                src={profileImage}
                alt={`${displayName} avatar`}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <Image
                src="/images/common-avatar.png"
                alt="Default avatar"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate font-medium text-neutral-900 dark:text-neutral-100">
              {displayName}
            </div>
            {designation && (
              <div className="truncate text-sm text-neutral-500 dark:text-neutral-400">
                {designation}
              </div>
            )}
          </div>
        </div>

        {/* Message Content */}
        <div className="flex flex-1 flex-col p-4">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Write a message..."
            className="flex-1 resize-none rounded-lg border-0 bg-neutral-50 p-3 text-neutral-900 placeholder-neutral-500 focus:outline-none dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder-neutral-400"
            rows={4}
          />
        </div>

        {/* Footer */}
        <div className="border-t border-neutral-200 px-[15px] py-[12px] dark:border-neutral-700">
          <div className="flex justify-end">
            <Button
              onClick={handleSend}
              disabled={
                !message.trim() ||
                isSending ||
                !recipientId ||
                status !== 'OPEN'
              }
              variant="black"
              size="sm"
              height="38px"
              className="min-w-[80px]">
              {isSending ? 'Sending...' : 'Send'}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MessageDialog;

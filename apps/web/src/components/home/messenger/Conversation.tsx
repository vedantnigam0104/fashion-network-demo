// Conversation.tsx (updated - replace existing file)
'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Image from 'next/image';
import { format, parseISO, isToday } from 'date-fns';
import { useMessagesHistory } from '@shared/query';
import { useWebSocket } from '@/src/app/hooks/useWebSocket';
import { Composer } from '@/src/components/home/messenger/Composer';
import { useQueryClient } from '@tanstack/react-query';
import { User } from '../../../../../../packages/api';

type Contact = {
  userContactId: number;
  fromUserId: number;
  toUserId: number;
  contactName: string;
  pictureUrl?: string | null;
  messageDisplay?: {
    message: string;
    messageType?: string;
    displayTime?: string;
    messageStatus?: string;
    senderId?: number;
  };
};

type MessageDto = {
  messageType: string;
  status: string;
  messageId: number;
  chatId: string | number;
  senderId: number;
  recipientId: number;
  message: string;
  created: string;
  displayDayBar?: boolean;
  displayValue?: string;
};

const SUBSCRIPTION_ID = 'sub-0';
const SOCKET_URL =
  'wss://msg-api.trendsapio.com//api/msg/ws/323/pm3ervhk/websocket';

const DateChip: React.FC<{ label: string }> = ({ label }) => (
  <div className="inline-block rounded-full bg-neutral-200 px-3 py-1 text-xs font-semibold text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
    {label}
  </div>
);

const buildSendFrame = (destination: string, bodyObj: any) => {
  const body = JSON.stringify(bodyObj);
  const encoder = new TextEncoder();
  const contentLength = encoder.encode(body).length;
  return `SEND\ndestination:${destination}\ncontent-length:${contentLength}\n\n${body}\u0000`;
};

function parseStompFrameDetailed(
  frameLike: any,
): { command: string; headers: Record<string, string>; body?: any } | null {
  if (frameLike == null) return null;
  let raw: string;
  if (Array.isArray(frameLike)) {
    raw =
      typeof frameLike[0] === 'string' ? frameLike[0] : String(frameLike[0]);
  } else if (typeof frameLike === 'string') {
    raw = frameLike;
    const trimmed = raw.trim();
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (
          Array.isArray(parsed) &&
          parsed.length > 0 &&
          typeof parsed[0] === 'string'
        ) {
          raw = parsed[0];
        }
      } catch {
        // keep raw
      }
    }
  } else {
    raw = String(frameLike);
  }

  const doubleNewlineIdx = raw.indexOf('\n\n');
  const terminatorIdx = raw.indexOf('\u0000');
  const headerPart =
    doubleNewlineIdx >= 0 ? raw.slice(0, doubleNewlineIdx) : raw;
  const bodyPart =
    doubleNewlineIdx >= 0
      ? terminatorIdx >= 0
        ? raw.slice(doubleNewlineIdx + 2, terminatorIdx)
        : raw.slice(doubleNewlineIdx + 2)
      : undefined;

  const lines = headerPart.split('\n').map((l) => l.trim());
  const command = lines[0] ?? 'UNKNOWN';
  const headers: Record<string, string> = {};
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;
    const idx = line.indexOf(':');
    if (idx > 0) {
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      headers[key] = val;
    }
  }

  let body: any = undefined;
  if (typeof bodyPart === 'string' && bodyPart.trim().length > 0) {
    const trimmed = bodyPart.trim();
    try {
      body = JSON.parse(trimmed);
    } catch {
      body = trimmed;
    }
  }

  return { command, headers, body };
}

export default function Conversation({
  selectedContact,
  currentUserId,
  composeTo,
  onSendMessage,
  suppressMessages = false,
  showComposer = true,
}: {
  selectedContact?: Contact | null;
  currentUserId?: number | null;
  composeTo?: User | null;
  onSendMessage?: (payload: any) => void;
  suppressMessages?: boolean;
  showComposer?: boolean;
}) {
  const [localMessages, setLocalMessages] = useState<MessageDto[]>([]);
  const localMessagesRef = useRef<MessageDto[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const fromUserId = selectedContact?.fromUserId ?? currentUserId;
  const toUserId = composeTo?.id ?? selectedContact?.toUserId;

  const { data: history, isLoading } = useMessagesHistory(fromUserId, toUserId);

  const {
    messages: socketMsgs,
    send: sendViaSocket,
    status: socketStatus,
  } = useWebSocket({
    url: SOCKET_URL,
  });
  const queryClient = useQueryClient();

  const stompConnectedRef = useRef(false);
  const subscribedRef = useRef(false);

  const messagesQueryKey = ['messages', fromUserId, toUserId];
  const contactsQueryKey = ['userContacts'];

  /* keep ref in sync with state to avoid stale closures */
  useEffect(() => {
    localMessagesRef.current = localMessages;
  }, [localMessages]);

  useEffect(() => {
    if (!history) return;
    setLocalMessages(history);
    localMessagesRef.current = history;
  }, [history]);

  useEffect(() => {
    if (socketStatus !== 'OPEN' || !currentUserId) return;

    if (!stompConnectedRef.current) {
      const connectFrame = `CONNECT\naccept-version:1.1\nheart-beat:0,0\n\n\u0000`;
      try {
        sendViaSocket(connectFrame);
      } catch (e) {
        console.error('CONNECT send failed', e);
      }
      stompConnectedRef.current = true;
    }

    if (!subscribedRef.current) {
      setTimeout(() => {
        const destination = `/user/${currentUserId}/queue/messages`;
        const subscribeFrame = `SUBSCRIBE\nid:${SUBSCRIPTION_ID}\ndestination:${destination}\n\n\u0000`;
        try {
          sendViaSocket(subscribeFrame);
          subscribedRef.current = true;
        } catch (e) {
          console.error('SUBSCRIBE failed', e);
        }
      }, 120);
    }
  }, [socketStatus, currentUserId, sendViaSocket]);

  /* helpers */
  const sortByCreatedAsc = (arr: MessageDto[]) =>
    arr.slice().sort((a, b) => {
      const ta = Date.parse(a.created || '') || 0;
      const tb = Date.parse(b.created || '') || 0;
      if (ta === tb) return a.messageId - b.messageId;
      return ta - tb;
    });

  const computeMaxCreatedMs = () => {
    let max = 0;
    try {
      (localMessagesRef.current || []).forEach((m) => {
        const t = Date.parse(m.created || '');
        if (!Number.isNaN(t) && t > max) max = t;
      });

      const cached: MessageDto[] | undefined =
        queryClient.getQueryData(messagesQueryKey);
      if (cached) {
        cached.forEach((m) => {
          const t = Date.parse(m.created || '');
          if (!Number.isNaN(t) && t > max) max = t;
        });
      }
    } catch {
      // ignore parsing errors
    }
    return max;
  };

  const patchMessagesCache = useCallback(
    (updater: (prev?: MessageDto[]) => MessageDto[] | undefined) => {
      try {
        const prev: MessageDto[] | undefined =
          queryClient.getQueryData(messagesQueryKey);
        const next = updater(prev);
        if (next !== undefined) {
          queryClient.setQueryData(messagesQueryKey, next);
        }
      } catch (e) {
        // ignore
      }
    },
    [queryClient, messagesQueryKey],
  );

  const patchContactsCache = useCallback(
    (userContactId: number, patch: Partial<Contact['messageDisplay']>) => {
      try {
        const prev: Contact[] | undefined =
          queryClient.getQueryData(contactsQueryKey);
        if (!prev) return;
        const next = prev.map((c) => {
          if (c.userContactId === userContactId) {
            return {
              ...c,
              messageDisplay: {
                ...(c.messageDisplay ?? {
                  message: '',
                  displayTime: '',
                  messageStatus: '',
                }),
                ...patch,
              },
            };
          }
          return c;
        });
        queryClient.setQueryData(contactsQueryKey, next);
      } catch (e) {
        // ignore
      }
    },
    [queryClient, contactsQueryKey],
  );

  useEffect(() => {
    if (!socketMsgs || socketMsgs.length === 0) return;
    const lastRaw = socketMsgs[socketMsgs.length - 1];
    if (lastRaw == null) return;

    const parsed = parseStompFrameDetailed(lastRaw);
    if (!parsed) return;

    const { command, headers, body } = parsed;

    if (typeof lastRaw === 'string' && lastRaw.trim() === '\n') {
      return;
    }
    if (Array.isArray(lastRaw) && lastRaw[0] === 'h') {
      return;
    }

    if (command === 'CONNECTED') {
      return;
    }

    if (command === 'SEND') {
      const msgIdHeader =
        headers['message-id'] ?? headers['message-id'.toLowerCase()];
      if (msgIdHeader) {
        const ackFrame = `ACK\nmessage-id:${msgIdHeader}\nsubscription:${SUBSCRIPTION_ID}\n\n\u0000`;
        try {
          sendViaSocket(ackFrame);
        } catch (e) {
          console.warn('ACK failed', e);
        }
      }

      const payload = (body && (body.payload ?? body)) ?? null;
      if (!payload) return;

      const normalized: MessageDto = {
        messageType: payload.messageType ?? 'TEXT',
        status: payload.status ?? payload.messageStatus ?? 'DELIVERED',
        messageId: payload.messageId ?? Date.now(),
        chatId:
          payload.chatId ??
          `${payload.senderId ?? payload.from}_${payload.recipientId ?? payload.to}`,
        senderId: payload.senderId ?? payload.from ?? 0,
        recipientId: payload.recipientId ?? payload.to ?? 0,
        message:
          payload.message ??
          (typeof body === 'string' ? body : JSON.stringify(body)),
        created: payload.created ?? new Date().toISOString(),
        displayDayBar: payload.displayDayBar,
        displayValue: payload.displayValue,
      };

      setLocalMessages((prev) => {
        let matched = false;
        const next = prev.map((m) => {
          if (
            m.messageId === normalized.messageId &&
            normalized.messageId < Date.now()
          ) {
            matched = true;
            return { ...m, ...normalized };
          }

          if (
            m.senderId === normalized.senderId &&
            m.chatId === normalized.chatId &&
            Math.abs(
              new Date(m.created).getTime() -
                new Date(normalized.created).getTime(),
            ) < 5000 &&
            (m.message === normalized.message ||
              normalized.message.includes(m.message) ||
              m.message.includes(normalized.message))
          ) {
            matched = true;
            return { ...m, ...normalized };
          }

          return m;
        });

        if (!matched) {
          return [...next, normalized];
        }
        return next;
      });

      // Patch messages cache
      patchMessagesCache((prev) => {
        const base = prev ?? [];
        const exists = base.find((x) => x.messageId === normalized.messageId);
        if (exists) {
          return base.map((m) =>
            m.messageId === normalized.messageId ? { ...m, ...normalized } : m,
          );
        }

        // try to replace optimistic using best-effort matching
        const idx = base.findIndex(
          (m) =>
            m.senderId === normalized.senderId &&
            m.chatId === normalized.chatId &&
            Math.abs(
              new Date(m.created).getTime() -
                new Date(normalized.created).getTime(),
            ) < 5000 &&
            (m.message === normalized.message ||
              normalized.message.includes(m.message) ||
              m.message.includes(normalized.message)),
        );
        if (idx >= 0) {
          const copy = [...base];
          copy[idx] = { ...copy[idx], ...normalized };
          return copy;
        }

        return [...base, normalized];
      });

      // Patch contacts cache
      const contactsData: Contact[] | undefined =
        queryClient.getQueryData(contactsQueryKey);

      const contactMatch = contactsData?.find((c) => {
        console.log({ c, normalized });

        return (
          (c.fromUserId === normalized.senderId &&
            c.toUserId === normalized.recipientId) ||
          (c.fromUserId === normalized.recipientId &&
            c.toUserId === normalized.senderId) ||
          String(c.userContactId) === String(normalized.chatId)
        );
      });

      if (contactMatch) {
        patchContactsCache(contactMatch.userContactId, {
          message: normalized.message,
          displayTime: format(parseISO(normalized.created), 'hh:mm a'),
          messageStatus: normalized.status,
          senderId: normalized.senderId,
        });
      } else {
        queryClient.invalidateQueries({ queryKey: contactsQueryKey });
      }
    }
  }, [
    socketMsgs,
    selectedContact,
    sendViaSocket,
    patchMessagesCache,
    patchContactsCache,
    queryClient,
  ]);

  useEffect(() => {
    return () => {
      stompConnectedRef.current = false;
      subscribedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [localMessages.length]);

  /* grouping */
  const grouped = useMemo(() => {
    const groups: Record<string, MessageDto[]> = {};
    (localMessages || []).forEach((m) => {
      const key = m.displayValue ?? format(parseISO(m.created), 'yyyy-MM-dd');
      const canonicalKey = format(parseISO(m.created), 'yyyy-MM-dd');
      groups[canonicalKey] = groups[canonicalKey] || [];
      groups[canonicalKey].push(m);
    });

    const entries = Object.entries(groups)
      .map(([key, msgs]) => {
        msgs.sort((a, b) => {
          const ta = Date.parse(a.created || '') || 0;
          const tb = Date.parse(b.created || '') || 0;
          if (ta === tb) return (a.messageId ?? 0) - (b.messageId ?? 0);
          return ta - tb;
        });

        const newestMsg = msgs[msgs.length - 1];
        const label =
          newestMsg?.displayValue ??
          (isToday(parseISO(newestMsg!.created))
            ? 'Today'
            : format(parseISO(newestMsg!.created), 'yyyy-MM-dd'));

        return { key, msgs, label };
      })
      .sort((a, b) => (a.key < b.key ? -1 : 1));

    return entries;
  }, [localMessages]);

  /* handleSend: send via socket, on success append optimistic + patch & refetch messages */
  const handleSend = useCallback(
    async (
  text: string,
  messageType: 'TEXT' | 'IMAGE' | 'VIDEO' = 'TEXT'
) => {
      if (!currentUserId) {
        console.warn('[Conversation] cannot send - missing currentUserId');
        return;
      }

      const recipient = toUserId;
      if (!recipient) {
        console.warn('[Conversation] cannot send - missing recipientId');
        return;
      }

      const chatId = `${currentUserId}_${recipient}`;

      const body: any = {
        senderId: currentUserId,
        recipientId: recipient,
        subject: '',
        message: text,
        messageType,
        userContactId: null,
      };

      // include userContactId only if we already have a contact
      if (selectedContact && !composeTo) {
        body.userContactId = selectedContact.userContactId;
      }

      const destination = '/app/message';
      const frame = buildSendFrame(destination, body);

      try {
        sendViaSocket(frame);
        const maxMs = computeMaxCreatedMs();
        const createdIso = new Date(
          Math.max(Date.now(), maxMs + 1),
        ).toISOString();

        const tempId = Date.now() + Math.floor(Math.random() * 1000);
        const optimistic: MessageDto = {
          messageType,
          status: 'DELIVERED',
          messageId: tempId,
          chatId,
          senderId: currentUserId,
          recipientId: recipient,
          message: text,
          created: createdIso,
        };

        // append optimistic to local state, then sort
        setLocalMessages((prev) => {
          const next = [...(prev ?? []), optimistic];
          const sorted = sortByCreatedAsc(next);
          localMessagesRef.current = sorted;
          return sorted;
        });

        // patch messages cache (append & sort)
        patchMessagesCache((prev) => {
          const base = prev ?? [];
          const next = [...base, optimistic];
          return sortByCreatedAsc(next);
        });

        // update contacts cache preview if we have selectedContact
        if (selectedContact) {
          patchContactsCache(selectedContact.userContactId, {
            message: text,
            displayTime: format(new Date(createdIso), 'hh:mm a'),
            messageStatus: 'DELIVERED',
            senderId: currentUserId,
          });
        } else {
          // no contact yet — server should create one. Just invalidate so the list refreshes.
        }

        // Ask server to refresh authoritative messages for this chat
        queryClient.invalidateQueries({ queryKey: contactsQueryKey });
        queryClient.invalidateQueries({ queryKey: messagesQueryKey });

        onSendMessage?.(body);
      } catch (err) {
        console.error('[Conversation] sendViaSocket failed', err);

        // failed optimistic fallback
        const maxMs = computeMaxCreatedMs();
        const createdIso = new Date(
          Math.max(Date.now(), maxMs + 1),
        ).toISOString();
        const failedTempId = Date.now() + Math.floor(Math.random() * 1000);
        const failedMsg: MessageDto = {
          messageType,
          status: 'FAILED',
          messageId: failedTempId,
          chatId,
          senderId: currentUserId,
          recipientId: recipient,
          message: text,
          created: createdIso,
        };

        setLocalMessages((prev) => {
          const next = [...(prev ?? []), failedMsg];
          const sorted = sortByCreatedAsc(next);
          localMessagesRef.current = sorted;
          return sorted;
        });

        patchMessagesCache((prev) => {
          const base = prev ?? [];
          const next = [...base, failedMsg];
          return sortByCreatedAsc(next);
        });

        if (selectedContact) {
          patchContactsCache(selectedContact.userContactId, {
            message: text,
            displayTime: format(new Date(createdIso), 'hh:mm a'),
            messageStatus: 'FAILED',
            senderId: currentUserId,
          });
        }
      }
    },
    [
      selectedContact,
      currentUserId,
      composeTo,
      onSendMessage,
      sendViaSocket,
      patchMessagesCache,
      patchContactsCache,
      queryClient,
      messagesQueryKey,
      contactsQueryKey,
      toUserId,
    ],
  );

  /* render */
  return (
    <div className="flex h-[inherit] flex-col bg-background pb-7 lg:pb-0">
      <div
        className="h-[calc(100vh_-_186px)] overflow-auto p-6"
        ref={scrollRef}
        role="list">
        {suppressMessages ? (
          // keep the same background/spacing but hide messages content
          <div className="h-full w-full" />
        ) : !selectedContact && !composeTo ? (
          <div className="mx-auto max-w-4xl text-center text-neutral-500 dark:text-neutral-400">
            <div className="py-20">
              <div className="mb-2 text-lg font-medium">
                No conversation loaded
              </div>
              <div className="text-sm">
                Select a contact to load messages — conversation will be
                integrated later.
              </div>
            </div>
          </div>
        ) : isLoading && (!localMessages || localMessages.length === 0) ? (
          <div className="p-6 text-center text-sm text-neutral-500">
            Loading messages...
          </div>
        ) : (
          <div className="space-y-6">
            {grouped.map(({ key: dateKey, msgs, label }) => {
              return (
                <div key={dateKey}>
                  <div className="mb-4 flex justify-center">
                    <DateChip label={label} />
                  </div>

                  <div className="space-y-4 px-2">
                    {msgs.map((m) => {
                      const me = m.senderId === currentUserId;
                      return (
                        <div
                          key={m.messageId}
                          className={`flex ${me ? 'justify-end' : 'justify-start'}`}>
                          <div
                            className={`flex items-start gap-3 ${me ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className="relative h-9 w-9 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                              <Image
                                src="/images/common-avatar.png"
                                alt="avatar"
                                fill
                                sizes="36px"
                                style={{ objectFit: 'cover' }}
                              />
                            </div>

                            <div className="max-w-[70%]">
                              <div
                                className={`inline-block rounded-xl px-4 py-2 shadow-sm ${me ? 'bg-white text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100' : 'bg-white text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100'}`}
                                style={{ borderRadius: 18 }}>
                                {m.messageType === 'IMAGE' ? (
                                  <a
                                    href={m.message}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block">
                                    <div className="relative h-48 w-48 overflow-hidden rounded-lg">
                                      <Image
                                        src={m.message}
                                        alt="Attachment"
                                        fill
                                        style={{ objectFit: 'cover' }}
                                      />
                                    </div>
                                  </a>
                                ) : (
                                  <div className="whitespace-pre-wrap break-words text-sm">
                                    {m.message}
                                  </div>
                                )}
                              </div>

                              <div
                                className={`mt-1 text-[11px] text-neutral-400 ${me ? 'text-right' : 'text-left'}`}>
                                <span>
                                  {format(parseISO(m.created), 'hh:mm a')}
                                </span>
                                {me && (
                                  <span
                                    className={`ml-2 inline-block ${m.status === 'SEEN' ? 'text-red-500' : m.status === 'FAILED' ? 'text-yellow-500' : 'text-neutral-400'}`}>
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="inline h-3 w-3"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2">
                                      <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* composer controlled by parent via showComposer prop */}
      {showComposer ? (
        <Composer
          onSend={(text: string) => handleSend(text)}
          onSendImage={(url: string) => handleSend(url, 'IMAGE')}
        />
      ) : null}
    </div>
  );
}

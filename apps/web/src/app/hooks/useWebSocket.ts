'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

/**
 * Simple singleton socket manager per URL.
 * Each entry holds the underlying WebSocket + subscribers.
 */
type Subscriber = (msg: string) => void;

type WSEntry = {
  ws: WebSocket | null;
  url: string;
  status: 'CONNECTING' | 'OPEN' | 'CLOSING' | 'CLOSED';
  subscribers: Set<Subscriber>;
  refCount: number;
  reconnectTimer?: number | null;
};

const GLOBAL_WS: Map<string, WSEntry> = new Map();

function createOrGetEntry(url: string): WSEntry {
  const existing = GLOBAL_WS.get(url);
  if (existing) {
    existing.refCount++;
    return existing;
  }

  const entry: WSEntry = {
    ws: null,
    url,
    status: 'CLOSED',
    subscribers: new Set(),
    refCount: 1,
    reconnectTimer: null,
  };

  GLOBAL_WS.set(url, entry);
  return entry;
}

function closeEntryIfUnused(entry: WSEntry) {
  entry.refCount = Math.max(0, entry.refCount - 1);
  if (entry.refCount === 0) {
    try {
      entry.ws?.close();
    } catch (e) {}
    if (entry.reconnectTimer) {
      window.clearTimeout(entry.reconnectTimer);
      entry.reconnectTimer = null;
    }
    GLOBAL_WS.delete(entry.url);
  }
}

function ensureConnected(entry: WSEntry) {
  if (entry.status === 'OPEN' || entry.status === 'CONNECTING') return;

  const url = entry.url;
  try {
    entry.status = 'CONNECTING';
    const ws = new WebSocket(url);
    entry.ws = ws;

    ws.onopen = () => {
      entry.status = 'OPEN';
    };

    ws.onmessage = (ev) => {
      const data = ev.data;
      entry.subscribers.forEach((s) => {
        try {
          s(data);
        } catch (e) {
          console.warn('subscriber callback failed', e);
        }
      });
    };

    ws.onclose = () => {
      entry.status = 'CLOSED';
      entry.ws = null;
      entry.reconnectTimer = window.setTimeout(() => {
        entry.reconnectTimer = null;
        ensureConnected(entry);
      }, 2000);
    };

    ws.onerror = (e) => {
      try {
        ws.close();
      } catch {}
      entry.status = 'CLOSED';
      entry.ws = null;
      if (!entry.reconnectTimer) {
        entry.reconnectTimer = window.setTimeout(() => {
          entry.reconnectTimer = null;
          ensureConnected(entry);
        }, 2000);
      }
    };
  } catch (err) {
    entry.status = 'CLOSED';
    entry.ws = null;
  }
}

export function useWebSocket(options?: { url?: string }) {
  const url =
    options?.url ??
    (typeof window !== 'undefined'
      ? window.location.origin.replace(/^http/, 'ws') + '/websocket'
      : '');
  const entryRef = useRef<WSEntry | null>(null);
  const [status, setStatus] = useState<
    'CONNECTING' | 'OPEN' | 'CLOSING' | 'CLOSED'
  >('CLOSED');
  const [messages, setMessages] = useState<string[]>([]);

  const subscribe = useMemo(
    () => (cb: Subscriber) => {
      if (!entryRef.current) return () => {};
      entryRef.current.subscribers.add(cb);
      return () => {
        entryRef.current && entryRef.current.subscribers.delete(cb);
      };
    },
    [],
  );

  useEffect(() => {
    if (!url) return;

    const entry = createOrGetEntry(url);
    entryRef.current = entry;

    ensureConnected(entry);
    setStatus(entry.status);

    const onMsg = (m: string) => {
      setMessages((prev) => [...prev, m]);
    };

    entry.subscribers.add(onMsg);

    const interval = window.setInterval(() => {
      setStatus(entry.status);
    }, 250);

    return () => {
      entry.subscribers.delete(onMsg);
      window.clearInterval(interval);
      closeEntryIfUnused(entry);
      entryRef.current = null;
    };
  }, [url]);

  const send = (payload: string | any) => {
    const entry = entryRef.current;
    if (!entry) {
      console.warn('no socket entry to send through');
      return;
    }
    ensureConnected(entry);

    // If payload is raw string (STOMP frame string), wrap into array and stringify
    const toSend =
      typeof payload === 'string'
        ? JSON.stringify([payload])
        : JSON.stringify(payload);

    const trySendNow = (e: WSEntry | undefined) => {
      if (e && e.ws && e.status === 'OPEN') {
        try {
          e.ws.send(toSend);
        } catch (e) {
          console.error('ws send failed', e);
        }
        return true;
      }
      return false;
    };

    if (!trySendNow(entry)) {
      const trySendLater = () => {
        const e2 = GLOBAL_WS.get(entry.url);
        if (trySendNow(e2)) {
          return;
        }
        setTimeout(trySendLater, 200);
      };
      trySendLater();
    }
  };

  const close = () => {
    const entry = entryRef.current;
    if (!entry) return;
    try {
      entry.ws?.close();
    } catch {}
    entry.ws = null;
    entry.status = 'CLOSED';
  };

  return {
    messages,
    send,
    status,
    close,
  };
}

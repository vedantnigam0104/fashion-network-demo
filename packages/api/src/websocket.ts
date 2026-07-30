// packages/api/src/websocket.ts
export type WSMessageHandler = (data: any) => void;

export type WebSocketService = {
  connect: () => Promise<void>;
  send: (data: any) => void;
  close: () => void;
  status: () => 'CONNECTING' | 'OPEN' | 'CLOSING' | 'CLOSED';
  subscribe: (handler: WSMessageHandler) => () => void; // returns unsubscribe
};

export type CreateWebSocketOptions = {
  autoReconnect?: boolean;
  reconnectIntervalMs?: number;
  // async callback to obtain a (possibly refreshed) token before each connection attempt
  getAuthToken?: () => Promise<string | null> | string | null;
  // how to deliver token to server:
  // 'query' -> append ?access_token=... to URL
  // 'protocol' -> pass token in the WebSocket protocols array (Sec-WebSocket-Protocol)
  // 'initialMessage' -> open socket then send an initial auth message like {type: 'auth', token}
  authStrategy?: 'query' | 'protocol' | 'initialMessage';
  // initial auth message builder (used when authStrategy === 'initialMessage')
  buildAuthMessage?: (token: string) => any;
};

const defaultBuildAuthMessage = (token: string) => ({ type: 'auth', token });

export const createWebSocketService = (
  url: string,
  opts: CreateWebSocketOptions = {},
): WebSocketService => {
  let ws: WebSocket | null = null;
  const subscribers = new Set<WSMessageHandler>();
  let reconnectTimer: number | undefined;
  let manualClose = false;
  const autoReconnect = opts.autoReconnect ?? true;
  const reconnectIntervalMs = opts.reconnectIntervalMs ?? 3000;
  const getAuthToken = opts.getAuthToken;
  const authStrategy = opts.authStrategy ?? 'query';
  const buildAuthMessage = opts.buildAuthMessage ?? defaultBuildAuthMessage;

  const notify = (data: any) => {
    subscribers.forEach((s) => {
      try {
        s(data);
      } catch (err) {
        console.error('ws handler error', err);
      }
    });
  };

  const resolveToken = async (): Promise<string | null> => {
    if (!getAuthToken) return null;
    try {
      const maybe = getAuthToken();
      if (maybe instanceof Promise) return await maybe;
      return maybe;
    } catch (e) {
      console.error('[WS] getAuthToken error', e);
      return null;
    }
  };

  const buildUrlWithToken = (baseUrl: string, token: string | null) => {
    if (!token) return baseUrl;
    // if url already has query params, append with &
    const separator = baseUrl.includes('?') ? '&' : '?';
    // encode token
    return `${baseUrl}${separator}access_token=${encodeURIComponent(token)}`;
  };

  const connect = async (): Promise<void> => {
    manualClose = false;
    if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;

    const token = await resolveToken();

    try {
      if (authStrategy === 'protocol') {
        // pass token as a subprotocol — server must read Sec-WebSocket-Protocol
        const protocols: string[] = token ? [token] : [];
        ws = new WebSocket(url, protocols);
      } else {
        // 'query' and 'initialMessage' both use the base URL for the constructor
        const urlToUse = authStrategy === 'query' ? buildUrlWithToken(url, token) : url;
        ws = new WebSocket(urlToUse);
      }
    } catch (err) {
      console.error('[WS] WebSocket construction failed', err);
      // schedule reconnect if allowed
      if (!manualClose && autoReconnect) {
        reconnectTimer = window.setTimeout(() => connect(), reconnectIntervalMs);
      }
      return;
    }

    ws.onopen = () => {
      console.info('[WS] connected', url);
      // if authStrategy === 'initialMessage', send an auth message now
      if (authStrategy === 'initialMessage' && token && ws && ws.readyState === WebSocket.OPEN) {
        try {
          const authMsg = buildAuthMessage(token);
          const payload = typeof authMsg === 'string' ? authMsg : JSON.stringify(authMsg);
          ws.send(payload);
        } catch (err) {
          console.error('[WS] failed to send initial auth message', err);
        }
      }
    };

    ws.onmessage = (evt) => {
      let parsed: any = evt.data;
      try {
        parsed = JSON.parse(evt.data);
      } catch (e) {
        // keep raw string
      }
      notify(parsed);
    };

    ws.onclose = (ev) => {
      console.info('[WS] closed', ev);
      ws = null;
      if (!manualClose && autoReconnect) {
        reconnectTimer = window.setTimeout(() => connect(), reconnectIntervalMs);
      }
    };

    ws.onerror = (err) => {
      console.error('[WS] error', err);
      // ignore — onclose will attempt reconnect
    };
  };

  const send = (data: any) => {
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      console.warn('[WS] send failed - socket not open');
      return;
    }
    const payload = typeof data === 'string' ? data : JSON.stringify(data);
    ws.send(payload);
  };

  const close = () => {
    manualClose = true;
    if (reconnectTimer) {
      window.clearTimeout(reconnectTimer);
      reconnectTimer = undefined;
    }
    if (ws) {
      ws.close();
      ws = null;
    }
  };

  const status = () => {
    if (!ws) return 'CLOSED';
    switch (ws.readyState) {
      case WebSocket.CONNECTING:
        return 'CONNECTING';
      case WebSocket.OPEN:
        return 'OPEN';
      case WebSocket.CLOSING:
        return 'CLOSING';
      case WebSocket.CLOSED:
        return 'CLOSED';
      default:
        return 'CLOSED';
    }
  };

  const subscribe = (handler: WSMessageHandler) => {
    subscribers.add(handler);
    return () => subscribers.delete(handler);
  };

  return { connect, send, close, status, subscribe };
};

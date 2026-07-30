function withTrailingSlash(url?: string) {
  if (!url) return '';
  return url.endsWith('/') ? url : `${url}/`;
}

/**
 * Read public envs.
 * In Next.js, only NEXT_PUBLIC_* are exposed to the browser.
 */
export const API_DOMAIN = withTrailingSlash(
  process.env.NEXT_PUBLIC_BACKEND_HOST_URL,
);
export const WS_DOMAIN = withTrailingSlash(
  process.env.NEXT_PUBLIC_WEBSOCKET_URL,
);
export const APP_DOMAIN = withTrailingSlash(process.env.NEXT_PUBLIC_APP_URL);

export const MEDIA_DOMAIN = withTrailingSlash(
  process.env.NEXT_PUBLIC_MEDIA_URL,
);

export const SOCKET_DOMAIN = withTrailingSlash(
  process.env.NEXT_PUBLIC_SOCKET_URL,
);

export const MESSAGE_DOMAIN = withTrailingSlash(
  process.env.NEXT_PUBLIC_MESSAGE_URL,
);

export const ASSET_DOMAIN = withTrailingSlash(
  process.env.NEXT_PUBLIC_ASSET_URL,
);

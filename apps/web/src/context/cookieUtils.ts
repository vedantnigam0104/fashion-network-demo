export const setCookie = (name: string, value: string, days?: number) => {
  if (typeof document === 'undefined') {
    return;
  }

  let expires = '';
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = '; expires=' + date.toUTCString();
  }
  document.cookie =
    name + '=' + encodeURIComponent(value) + expires + '; path=/';
};

export const getCookie = (name: string): string | null => {
  if (typeof document === 'undefined') {
    return null;
  }

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    const lastPart = parts.pop();
    if (!lastPart) {
      return null;
    }
    const segment = lastPart.split(';').shift();
    return segment ? decodeURIComponent(segment) : null;
  }
  return null;
};

export const deleteCookie = (name: string) => {
  if (typeof document === 'undefined') {
    return;
  }
  document.cookie = name + '=; Max-Age=0; path=/';
};

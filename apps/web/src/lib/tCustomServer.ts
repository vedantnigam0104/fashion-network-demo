import { tServer } from '@shared/locales/server-translate';
import '../i18n';

export function tCustomServer(key: string): string | string[] {
  const locale = 'en';
  const value = tServer(locale, key);

  // Auto-detect if it's an array
  if (Array.isArray(value)) {
    return value as string[];
  }

  return value as string;
}

export function tCustomArray(
  key: string,
  params?: Record<string, string | number>,
): string[] {
  const locale = 'en';
  const value = tServer<string | string[]>(locale, key, params);

  if (Array.isArray(value)) {
    return value;
  }
  if (typeof value === 'string') {
    return [value];
  }
  return [];
}

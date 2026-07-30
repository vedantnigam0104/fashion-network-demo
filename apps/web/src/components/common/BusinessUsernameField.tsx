'use client';

import * as React from 'react';
import { Input } from '@shared/ui/Input';
import { Label } from '@shared/ui/Label';
import { Check, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type Status =
  | 'idle'
  | 'validating'
  | 'available'
  | 'taken'
  | 'format-error'
  | 'error';

export interface BusinessUsernameFieldProps {
  /** Controlled value (without prefix). Will be normalized to lowercase. */
  value: string;
  onChange: (next: string) => void;

  /** Called after validation completes (lets parent enable/disable submit). */
  onAvailabilityChange?: (available: boolean) => void;

  /** UI */
  label?: React.ReactNode;
  prefix?: string; // e.g. https://www.trendsapio.com/p/
  placeholder?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;

  /** Validation behavior */
  validateOnBlurOnly?: boolean; // default true (per requirement)
  min?: number; // default 3
  max?: number; // default 30

  /** Switch from mock to real easily when wiring API later */
  useMockApi?: boolean; // default true
  bearerToken?: string; // pass when useMockApi = false
}

/** Basic username guard: lowercase letters, digits, hyphen; no edge hyphen; length */
function formatOK(u: string, min = 3, max = 30) {
  if (u.length < min || u.length > max) return false;
  return /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(u);
}

async function mockCheckUsername(username: string) {
  // latency to feel real
  await new Promise((r) => setTimeout(r, 550));
  // simple deterministic rule so designers/devs can test both states
  const taken = /test/i.test(username) || username.endsWith('0');
  return {
    available: !taken,
    message: taken ? 'Username not available' : 'Username accepted',
  };
}

async function realCheckUsername(username: string, bearerToken: string) {
  const url = `https://dts-api.trendsapio.com/api/users/checkUserName?username=${encodeURIComponent(
    username,
  )}`;
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      authorization: `Bearer ${bearerToken}`,
    },
  });
  if (!res.ok) throw new Error('Network error');
  const data = await res.json();
  return {
    available: !!data?.result?.available,
    message: String(data?.message ?? ''),
  };
}

export function BusinessUsernameField({
  value,
  onChange,
  onAvailabilityChange,
  label = 'Business Username *',
  prefix = 'https://www.trendsapio.com/p/',
  placeholder = 'Enter business username',
  className,
  required = true,
  disabled,
  validateOnBlurOnly = true,
  min = 3,
  max = 30,
  useMockApi = true,
  bearerToken = '',
}: BusinessUsernameFieldProps) {
  const [status, setStatus] = React.useState<Status>('idle');
  const [msg, setMsg] = React.useState('');
  const [touched, setTouched] = React.useState(false);

  const showRequired = required && touched && !value;
  const showFormat = status === 'format-error';

  const runValidation = React.useCallback(async () => {
    if (!value) {
      setStatus('idle');
      setMsg('');
      onAvailabilityChange?.(false);
      return;
    }
    if (!formatOK(value, min, max)) {
      setStatus('format-error');
      setMsg(
        `Use ${min}-${max} chars: a–z, 0–9, hyphen (no leading/trailing hyphen).`,
      );
      onAvailabilityChange?.(false);
      return;
    }
    setStatus('validating');
    setMsg('');
    try {
      const { available, message } = useMockApi
        ? await mockCheckUsername(value)
        : await realCheckUsername(value, bearerToken);
      setStatus(available ? 'available' : 'taken');
      setMsg(message || (available ? 'Available' : 'Not available'));
      onAvailabilityChange?.(available);
    } catch {
      setStatus('error');
      setMsg('Could not validate username');
      onAvailabilityChange?.(false);
    }
  }, [value, min, max, onAvailabilityChange, useMockApi, bearerToken]);

  // Optional: live validation when validateOnBlurOnly = false
  React.useEffect(() => {
    if (!validateOnBlurOnly) {
      if (!value) {
        setStatus('idle');
        setMsg('');
        onAvailabilityChange?.(false);
      } else {
        setStatus('idle'); // reset while typing; will be immediately validated by effect below
        const id = setTimeout(() => void runValidation(), 450);
        return () => clearTimeout(id);
      }
    }
  }, [value, validateOnBlurOnly, runValidation, onAvailabilityChange]);

  return (
    <div className={cn('space-y-1', className)}>
      <Label className="text-sm">{label}</Label>

      <div className="relative">
        <Input
          addonLeft={prefix}
          size="md"
          appearance="soft"
          placeholder={placeholder}
          value={value}
          disabled={disabled}
          inputClassName="ps-0"
          addonLeftClassName="pe-2"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          onChange={(e) => {
            const v = e.target.value.trim().toLowerCase();
            onChange(v);
            if (validateOnBlurOnly) {
              setStatus('idle'); // clear icon while editing
              setMsg('');
            }
          }}
          onBlur={() => {
            setTouched(true);
            if (validateOnBlurOnly) void runValidation();
          }}
          aria-invalid={
            showRequired ||
            showFormat ||
            status === 'taken' ||
            status === 'error'
          }
          aria-describedby="username-hint"
        />

        {/* right status icon */}
        <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
          {status === 'validating' && (
            <Loader2
              className="h-4 w-4 animate-spin text-neutral-400"
              aria-hidden
            />
          )}
          {status === 'available' && (
            <Check className="h-4 w-4 text-emerald-500" aria-hidden />
          )}
          {(status === 'taken' || status === 'error' || showFormat) && (
            <X className="h-4 w-4 text-red-500" aria-hidden />
          )}
        </div>
      </div>

      {/* helper / errors */}
      {showRequired && (
        <p id="username-hint" className="text-[13px] font-medium text-red-500">
          Business Username is required
        </p>
      )}
      {showFormat && (
        <p className="text-[13px] font-medium text-red-500">{msg}</p>
      )}
      {status === 'taken' && (
        <p className="text-[13px] font-medium text-red-500">
          {msg || 'Not available'}
        </p>
      )}
      {status === 'available' && (
        <p className="text-[13px] text-emerald-500">{msg || 'Available'}</p>
      )}
      {status === 'error' && (
        <p className="text-[13px] font-medium text-red-500">{msg}</p>
      )}
    </div>
  );
}

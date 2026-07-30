import * as React from 'react';
import { cn } from '../lib/utils';
import { Chip } from '../Chip';

interface EmailChipsInputProps {
  value: string[];
  onChange: (emails: string[]) => void;
  placeholder?: string;
  className?: string;
  validateEmail?: (email: string) => boolean;
  invalidHelper?: (badToken: string) => string;
  helperText?: string;
  inputId?: string;
}

const defaultEmailValidator = (v: string) =>
  /^[^\s@,<>"']+@[^\s@<>,"']+\.[^\s@<>,"']{2,}$/.test(v);

const EmailChipsInput = ({
  value,
  onChange,
  placeholder = 'Enter Email',
  className,
  validateEmail = defaultEmailValidator,
  invalidHelper = (t) => `${t} is not a valid email.`,
  helperText = 'Enter multiple email addresses with comma separated or hit enter',
  inputId,
}: EmailChipsInputProps) => {
  const [input, setInput] = React.useState('');
  const [badToken, setBadToken] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const commit = React.useCallback(
    (raw: string) => {
      const trimmed = raw.trim().replace(/[,;\s]+$/, ''); // remove trailing separators
      if (!trimmed) {
        return;
      }

      // split by comma/semicolon/space/newline
      const tokens = trimmed
        .split(/[,\n;]+|\s{2,}/g)
        .map((t) => t.trim())
        .filter(Boolean);

      const next = [...value];
      let invalid: string | null = null;

      tokens.forEach((t) => {
        if (!validateEmail(t)) {
          invalid = t;
          return;
        }
        if (!next.includes(t)) {
          next.push(t);
        }
      });

      if (invalid) {
        setBadToken(invalid);
      } else {
        setBadToken(null);
      }

      onChange(next);
      setInput('');
    },
    [onChange, validateEmail, value],
  );

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',' || e.key === 'Tab') {
      e.preventDefault();
      commit(input || '');
      return;
    }
    if (e.key === 'Backspace' && input === '' && value.length) {
      // delete last chip
      e.preventDefault();
      const next = [...value];
      next.pop();
      onChange(next);
    }
  };

  const onPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const dt = e.clipboardData as unknown as {
      getData?: (t: string) => string;
    };
    const text = (dt?.getData?.('text') ?? '') as string;
    if (/[,\n;]/.test(text)) {
      e.preventDefault();
      commit(text);
    }
  };

  const removeAt = (idx: number) => {
    const next = value.filter((_, i) => i !== idx);
    onChange(next);
  };

  return (
    <div className={cn('w-full', className)}>
      <div
        className={cn(
          'flex min-h-10 w-full flex-wrap items-center gap-2 rounded-sm bg-[#F2F2F2] px-3 py-2 shadow-sm transition-colors',
          'text-neutral-900',
          'dark:bg-neutral-700 dark:text-neutral-100',
        )}>
        {/* chips */}
        {value.map((email, idx) => (
          <Chip
            key={email}
            size="md"
            variant="soft"
            onRemove={() => removeAt(idx)}>
            {email}
          </Chip>
        ))}

        {/* input */}
        <input
          id={inputId}
          ref={inputRef}
          className={cn(
            'min-w-[160px] flex-1 bg-transparent text-sm outline-none placeholder:text-neutral-400',
            'dark:placeholder:text-neutral-500',
          )}
          placeholder={value.length ? '' : placeholder}
          value={input}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setInput(e.currentTarget.value)
          }
          onKeyDown={onKeyDown}
          onPaste={onPaste}
          autoComplete="off"
          inputMode="email"
        />
      </div>

      {/* helper / error text */}
      <p
        className={cn(
          'mt-2 text-sm',
          badToken
            ? 'text-red-600 dark:text-red-400'
            : 'text-neutral-500 dark:text-neutral-400',
        )}
        role={badToken ? 'alert' : undefined}>
        {badToken ? invalidHelper(badToken) : helperText}
      </p>
    </div>
  );
};

export default EmailChipsInput;

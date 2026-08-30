// NCRP Captcha — one security-check row, replacing four copy-pasted ones and
// three copies of the same character generator.
// The component owns the code and the refresh; the caller owns only the
// citizen's answer. `look` picks between the struck-through and striped plates.

'use client';

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';
import * as Input from './input';

/** Ambiguous glyphs (0/O, 1/l/I) are left out on purpose. */
export const CAPTCHA_CHARS =
  'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';

/** Rendered on the server so the plate is never blank; replaced on mount. */
const SEED_CODE = '9XVSh6';

/** The generator the three forms were each carrying their own copy of. */
export function generateCaptcha(length = 6) {
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)];
  }
  return out;
}

export const captchaVariants = tv({
  slots: {
    root: 'flex w-full flex-wrap items-center gap-2.5',
    plate: [
      'flex h-10 shrink-0 select-none items-center justify-center px-3.5',
      'rounded-10 ring-1 ring-inset ring-stroke-soft-200',
      'transition duration-200 ease-out',
    ],
    code: 'font-mono text-label-md tracking-widest text-text-sub-600',
    refresh: [
      'flex size-9 shrink-0 items-center justify-center rounded-8 bg-transparent text-primary-base',
      'outline-none transition duration-200 ease-out',
      'hover:bg-primary-50',
      'focus-visible:shadow-button-primary-focus',
      'disabled:pointer-events-none disabled:text-text-disabled-300',
    ],
    field: 'min-w-0 flex-1',
  },
  variants: {
    look: {
      /* The struck-through plate used by track-complaint and the suspect forms. */
      plain: {
        plate: 'bg-bg-weak-50',
        code: 'line-through decoration-stroke-sub-300',
      },
      /* The striped plate the volunteer login panel uses. */
      striped: {
        plate: [
          'w-28',
          'bg-[repeating-linear-gradient(115deg,var(--color-bg-weak-25)_0_7px,var(--color-bg-weak-50)_7px_14px)]',
        ],
        code: '-skew-x-6 font-semibold',
      },
    },
  },
  defaultVariants: {
    look: 'plain',
  },
});

type CaptchaProps = VariantProps<typeof captchaVariants> & {
  /** The citizen's answer. */
  value: string;
  onChange: (value: string) => void;
  /** Number of characters in the generated code. */
  length?: number;
  /** Fixed starting code — otherwise one is generated on mount. */
  defaultCode?: string;
  /** Told when the code changes, for callers that need to verify it. */
  onCodeChange?: (code: string) => void;
  placeholder?: string;
  label?: string;
  hasError?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
};

const Captcha = React.forwardRef<HTMLDivElement, CaptchaProps>(
  (
    {
      value,
      onChange,
      length = 6,
      defaultCode,
      onCodeChange,
      placeholder = 'Enter captcha',
      label = 'Enter captcha',
      hasError,
      disabled = false,
      look,
      id,
      className,
    },
    ref,
  ) => {
    const [code, setCode] = React.useState(defaultCode ?? SEED_CODE);
    const styles = captchaVariants({ look });

    const refresh = React.useCallback(() => {
      const next = generateCaptcha(length);
      setCode(next);
      onCodeChange?.(next);
    }, [length, onCodeChange]);

    // Generating during render would differ between server and client, so the
    // first real code is drawn once the component is on the page.
    const seeded = React.useRef(defaultCode !== undefined);
    React.useEffect(() => {
      if (seeded.current) return;
      seeded.current = true;
      refresh();
    }, [refresh]);

    return (
      <div ref={ref} className={styles.root({ class: className })}>
        <span className={styles.plate()}>
          <span aria-hidden="true" className={styles.code()}>
            {code}
          </span>
          <span className="sr-only">{`Security check code: ${code.split('').join(' ')}`}</span>
        </span>

        <button
          type="button"
          onClick={refresh}
          disabled={disabled}
          aria-label="Refresh the security check"
          className={styles.refresh()}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-4">
            <path
              d="M21 12a9 9 0 1 1-2.64-6.36M21 3v5h-5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <Input.Root
          hasError={hasError}
          disabled={disabled}
          className={styles.field()}
        >
          <Input.Wrapper>
            <Input.Input
              id={id}
              type="text"
              autoComplete="off"
              value={value}
              onChange={(event) => onChange(event.target.value)}
              placeholder={placeholder}
              aria-label={label}
            />
          </Input.Wrapper>
        </Input.Root>
      </div>
    );
  },
);
Captcha.displayName = 'Captcha';

export { Captcha as Root, Captcha };

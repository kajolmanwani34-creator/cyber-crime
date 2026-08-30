// NCRP DigitInput — the six one-time-password boxes, which until now were six
// bare inputs with no focus state and no movement between them.
// One box per digit so the value stays legible; the keyboard work (advance,
// backspace, arrows, paste-to-fill) lives here rather than at each call site.

'use client';

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const digitInputVariants = tv({
  slots: {
    root: 'flex w-full items-center gap-2',
    input: [
      'h-11 w-full min-w-0 flex-1 rounded-10 bg-bg-white-0 p-0 text-center',
      'font-mono text-label-md text-text-strong-950',
      'ring-1 ring-inset ring-stroke-soft-200',
      'outline-none transition duration-200 ease-out',
      'hover:ring-stroke-sub-300',
      'focus-visible:ring-primary-base focus-visible:shadow-field-focus',
      'disabled:pointer-events-none disabled:bg-bg-weak-50 disabled:text-text-disabled-300',
    ],
  },
  variants: {
    hasError: {
      true: {
        input: [
          'ring-error-base',
          'hover:ring-error-base',
          'focus-visible:ring-error-base focus-visible:shadow-button-error-focus',
        ],
      },
      false: {},
    },
  },
  defaultVariants: {
    hasError: false,
  },
});

type DigitInputProps = VariantProps<typeof digitInputVariants> & {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  /** Names the group; each box announces its own position within it. */
  label?: string;
  className?: string;
};

const DigitInputRoot = React.forwardRef<HTMLDivElement, DigitInputProps>(
  (
    {
      length = 6,
      value,
      onChange,
      disabled = false,
      hasError,
      label = 'One-time password',
      className,
    },
    ref,
  ) => {
    const refs = React.useRef<Array<HTMLInputElement | null>>([]);
    const { root, input } = digitInputVariants({ hasError });

    // Positions are held locally so clearing a middle box leaves a gap rather
    // than sliding every later digit one place to the left. The value handed
    // back to the caller is still the plain compacted string.
    const [digits, setDigits] = React.useState<string[]>(() =>
      Array.from({ length }, (_, i) => value[i] ?? ''),
    );

    React.useEffect(() => {
      setDigits((current) => {
        if (current.join('') === value && current.length === length) return current;
        return Array.from({ length }, (_, i) => value[i] ?? '');
      });
    }, [length, value]);

    const commit = (next: string[]) => {
      setDigits(next);
      onChange(next.join(''));
    };

    const focusBox = (index: number) => {
      const box = refs.current[Math.max(0, Math.min(length - 1, index))];
      box?.focus();
      box?.select();
    };

    const write = (index: number, char: string) => {
      const next = digits.slice();
      next[index] = char;
      commit(next);
    };

    const handleChange = (index: number, raw: string) => {
      const clean = raw.replace(/\D/g, '');
      if (!clean) {
        write(index, '');
        return;
      }
      // Typing over a filled box, or a mobile keyboard delivering a burst.
      const next = digits.slice();
      for (let i = 0; i < clean.length && index + i < length; i += 1) {
        next[index + i] = clean[i];
      }
      commit(next);
      focusBox(index + clean.length);
    };

    const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Backspace') {
        event.preventDefault();
        if (digits[index]) {
          write(index, '');
        } else if (index > 0) {
          const next = digits.slice();
          next[index - 1] = '';
          commit(next);
          focusBox(index - 1);
        }
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        focusBox(index - 1);
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        focusBox(index + 1);
        return;
      }
      if (event.key === 'Home') {
        event.preventDefault();
        focusBox(0);
        return;
      }
      if (event.key === 'End') {
        event.preventDefault();
        focusBox(length - 1);
      }
    };

    const handlePaste = (index: number, event: React.ClipboardEvent<HTMLInputElement>) => {
      const pasted = event.clipboardData.getData('text').replace(/\D/g, '');
      if (!pasted) return;
      event.preventDefault();
      const next = digits.slice();
      for (let i = 0; i < pasted.length && index + i < length; i += 1) {
        next[index + i] = pasted[i];
      }
      commit(next);
      focusBox(index + pasted.length);
    };

    return (
      <div ref={ref} role="group" aria-label={label} className={root({ class: className })}>
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            disabled={disabled}
            value={digit}
            aria-label={`${label} digit ${index + 1} of ${length}`}
            aria-invalid={hasError || undefined}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={(event) => handlePaste(index, event)}
            onFocus={(event) => event.currentTarget.select()}
            className={input()}
          />
        ))}
      </div>
    );
  },
);
DigitInputRoot.displayName = 'DigitInputRoot';

export { DigitInputRoot as Root, DigitInputRoot as DigitInput };

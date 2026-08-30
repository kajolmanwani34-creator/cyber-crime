// NCRP FileDrop — the dashed "Upload supporting evidence" zone.
// A `<label>` over a real file input, so the whole panel is one large target
// the keyboard can reach and the screen reader announces as a file field —
// rather than the inert bordered div it replaces.

'use client';

import * as React from 'react';
import { recursiveCloneChildren, tv, type VariantProps } from '@/lib/utils';

const FILE_DROP_ICON_NAME = 'FileDropIcon';
const FILE_DROP_BODY_NAME = 'FileDropBody';
const FILE_DROP_TITLE_NAME = 'FileDropTitle';
const FILE_DROP_SUB_NAME = 'FileDropSub';

export const fileDropVariants = tv({
  slots: {
    // A dashed edge cannot be drawn with a ring, so this one zone uses a
    // dashed outline instead — it still sits outside the box like a ring.
    root: [
      'flex w-full cursor-pointer items-center gap-3 rounded-10 p-4 text-left',
      'bg-bg-weak-50 outline-1 -outline-offset-1 outline-dashed outline-stroke-sub-300',
      'transition duration-200 ease-out',
      'hover:bg-primary-50 hover:outline-primary-base',
      'has-[input:focus-visible]:outline-primary-base has-[input:focus-visible]:shadow-field-focus',
      'has-[input:disabled]:pointer-events-none has-[input:disabled]:bg-bg-weak-50 has-[input:disabled]:outline-stroke-soft-200',
    ],
    input: 'sr-only',
    icon: 'size-5 shrink-0 text-primary-base transition duration-200 ease-out',
    body: 'flex min-w-0 flex-col gap-0.5',
    title: 'flex items-center gap-0.5 text-label-sm text-text-label-800',
    sub: 'text-paragraph-xs text-text-sub-600',
  },
  variants: {
    hasError: {
      true: {
        root: [
          'outline-error-base',
          'hover:bg-error-50 hover:outline-error-base',
          'has-[input:focus-visible]:outline-error-base has-[input:focus-visible]:shadow-button-error-focus',
        ],
        icon: 'text-error-base',
        title: 'text-error-dark',
      },
      false: {},
    },
    disabled: {
      true: {
        root: 'pointer-events-none bg-bg-weak-50 outline-stroke-soft-200',
        icon: 'text-text-disabled-300',
        title: 'text-text-disabled-300',
        sub: 'text-text-disabled-300',
      },
      false: {},
    },
  },
  defaultVariants: {
    hasError: false,
    disabled: false,
  },
});

type FileDropSharedProps = VariantProps<typeof fileDropVariants>;

const FILE_DROP_TARGETS = [
  FILE_DROP_ICON_NAME,
  FILE_DROP_BODY_NAME,
  FILE_DROP_TITLE_NAME,
  FILE_DROP_SUB_NAME,
];

type FileDropRootProps = Omit<React.LabelHTMLAttributes<HTMLLabelElement>, 'onChange'> &
  FileDropSharedProps & {
    /** Forwarded to the file input — `accept`, `multiple`, `name`, `onChange`. */
    inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  };

const FileDropRoot = React.forwardRef<HTMLLabelElement, FileDropRootProps>(
  ({ children, inputProps, hasError, disabled, className, ...rest }, ref) => {
    const uniqueId = React.useId();
    const { root, input } = fileDropVariants({ hasError, disabled });

    const shared: FileDropSharedProps = { hasError, disabled };
    const extended = recursiveCloneChildren(
      children as React.ReactElement[],
      shared as Record<string, unknown>,
      FILE_DROP_TARGETS,
      uniqueId,
    );

    return (
      <label ref={ref} className={root({ class: className })} {...rest}>
        <input
          type="file"
          disabled={disabled ?? undefined}
          aria-invalid={hasError || undefined}
          {...inputProps}
          className={input({ class: inputProps?.className })}
        />
        {extended}
      </label>
    );
  },
);
FileDropRoot.displayName = 'FileDropRoot';

type FileDropIconProps = React.SVGAttributes<SVGSVGElement> & FileDropSharedProps;

function FileDropIcon({ hasError, disabled, className, ...rest }: FileDropIconProps) {
  const { icon } = fileDropVariants({ hasError, disabled });
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={icon({ class: className })}
      {...rest}
    >
      <path
        d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 20h16"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
FileDropIcon.displayName = FILE_DROP_ICON_NAME;

type FileDropBodyProps = React.HTMLAttributes<HTMLDivElement> & FileDropSharedProps;

const FileDropBody = React.forwardRef<HTMLDivElement, FileDropBodyProps>(
  ({ hasError, disabled, className, ...rest }, ref) => {
    const { body } = fileDropVariants({ hasError, disabled });
    return <div ref={ref} className={body({ class: className })} {...rest} />;
  },
);
FileDropBody.displayName = FILE_DROP_BODY_NAME;

type FileDropTextProps = React.HTMLAttributes<HTMLSpanElement> & FileDropSharedProps;

/** "Upload supporting evidence" — carries the asterisk when required. */
const FileDropTitle = React.forwardRef<HTMLSpanElement, FileDropTextProps>(
  ({ hasError, disabled, className, ...rest }, ref) => {
    const { title } = fileDropVariants({ hasError, disabled });
    return <span ref={ref} className={title({ class: className })} {...rest} />;
  },
);
FileDropTitle.displayName = FILE_DROP_TITLE_NAME;

/** "File size should not exceed 5 MB". */
const FileDropSub = React.forwardRef<HTMLSpanElement, FileDropTextProps>(
  ({ hasError, disabled, className, ...rest }, ref) => {
    const { sub } = fileDropVariants({ hasError, disabled });
    return <span ref={ref} className={sub({ class: className })} {...rest} />;
  },
);
FileDropSub.displayName = FILE_DROP_SUB_NAME;

export {
  FileDropRoot as Root,
  FileDropIcon as Icon,
  FileDropBody as Body,
  FileDropTitle as Title,
  FileDropSub as Sub,
};

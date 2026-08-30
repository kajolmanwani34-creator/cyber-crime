// NCRP Page — the interior page shell and the header that opens it.
// The column was hand-rolled at eight different widths with two different top
// paddings; here there are four named widths (all from the container tokens)
// and one padding rhythm. `PageHeader` folds six one-off `clamp()` headings
// into a single `size` prop that steps through the `title-h*` scale.

import * as React from 'react';
import { tv, type VariantProps } from '@/lib/utils';

export const pageVariants = tv({
  slots: {
    root: 'mx-auto flex w-full flex-col',
  },
  variants: {
    width: {
      /** 900px — forms and long-form reading. */
      form: { root: 'max-w-form' },
      /** 1180px — the default interior column. */
      page: { root: 'max-w-page' },
      /** 1280px — full-bleed shell: header, footer, home. */
      shell: { root: 'max-w-shell' },
      /** A single card: sign-in, OTP, acknowledgement. */
      narrow: { root: 'max-w-lg' },
    },
    padding: {
      default: { root: 'px-6 pt-9 pb-16' },
      roomy: { root: 'px-6 pt-11 pb-16' },
      none: {},
    },
    gap: {
      none: { root: 'gap-0' },
      compact: { root: 'gap-4' },
      default: { root: 'gap-5' },
      loose: { root: 'gap-8' },
    },
  },
  defaultVariants: {
    width: 'page',
    padding: 'default',
    gap: 'default',
  },
});

type PageRootProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof pageVariants>;

const PageRoot = React.forwardRef<HTMLDivElement, PageRootProps>(
  ({ width, padding, gap, className, ...rest }, ref) => {
    const { root } = pageVariants({ width, padding, gap });
    return <div ref={ref} className={root({ class: className })} {...rest} />;
  },
);
PageRoot.displayName = 'PageRoot';

export const pageHeaderVariants = tv({
  slots: {
    root: 'flex w-full flex-col',
    layout: 'flex w-full flex-wrap items-start gap-x-6 gap-y-4',
    tile: [
      'flex size-11 shrink-0 items-center justify-center rounded-10',
      'bg-primary-50 text-primary-base ring-1 ring-inset ring-primary-100',
    ],
    body: 'flex min-w-0 flex-1 flex-col gap-1.5',
    eyebrow: 'text-subheading-xs uppercase text-text-sub-600',
    title: 'text-balance text-text-heading-900',
    blurb: 'max-w-3xl text-pretty text-paragraph-sm text-text-sub-600',
    actions: 'flex shrink-0 flex-wrap items-center gap-3',
  },
  variants: {
    /* Six heading treatments existed on the pages; they collapse to five
       steps of the title scale, each with its own responsive ramp. */
    size: {
      /** was a static 22px section title */
      section: { title: 'text-title-h6' },
      /** was clamp(24px,4vw,32px) and clamp(26px,4vw,34px) */
      small: { title: 'text-title-h5 md:text-title-h4' },
      /** was clamp(26px,4vw,36px) */
      medium: { title: 'text-title-h5 sm:text-title-h4 lg:text-title-h3' },
      /** was clamp(30px,5vw,40px) */
      large: { title: 'text-title-h4 lg:text-title-h3' },
      /** was clamp(34px,6vw,52px) — the home and campaign heroes */
      display: { title: 'text-title-h4 sm:text-title-h3 lg:text-title-h2' },
    },
    align: {
      start: {},
      center: {
        layout: 'flex-col items-center justify-center text-center',
        body: 'items-center',
        blurb: 'text-center',
        actions: 'justify-center',
      },
    },
  },
  defaultVariants: {
    size: 'section',
    align: 'start',
  },
});

type PageHeaderRootProps = Omit<React.HTMLAttributes<HTMLElement>, 'title'> &
  VariantProps<typeof pageHeaderVariants> & {
    eyebrow?: React.ReactNode;
    title: React.ReactNode;
    blurb?: React.ReactNode;
    /** Buttons or filters pinned to the far right; they wrap below on narrow screens. */
    actions?: React.ReactNode;
    /** Leading icon tile — pass the icon, the tile is drawn for you. */
    icon?: React.ReactNode;
    /** Heading level, so a section header does not have to be an `h1`. */
    as?: 'h1' | 'h2' | 'h3';
  };

const PageHeaderRoot = React.forwardRef<HTMLElement, PageHeaderRootProps>(
  (
    { size, align, eyebrow, title, blurb, actions, icon, as, children, className, ...rest },
    ref,
  ) => {
    const Heading = as || 'h1';
    const { root, layout, tile, body, eyebrow: eyebrowCls, title: titleCls, blurb: blurbCls, actions: actionsCls } =
      pageHeaderVariants({ size, align });

    return (
      <header ref={ref} className={root({ class: className })} {...rest}>
        <div className={layout()}>
          {icon ? <span className={tile()}>{icon}</span> : null}
          <div className={body()}>
            {eyebrow ? <span className={eyebrowCls()}>{eyebrow}</span> : null}
            <Heading className={titleCls()}>{title}</Heading>
            {blurb ? <p className={blurbCls()}>{blurb}</p> : null}
          </div>
          {actions ? <div className={actionsCls()}>{actions}</div> : null}
        </div>
        {children}
      </header>
    );
  },
);
PageHeaderRoot.displayName = 'PageHeaderRoot';

export {
  PageRoot as Root,
  PageRoot as Page,
  PageHeaderRoot as Header,
  PageHeaderRoot as PageHeader,
};

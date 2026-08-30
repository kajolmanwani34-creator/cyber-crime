'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import ImageSlot from './ImageSlot';
import * as Accordion from '@/components/ui/accordion';
import * as Button from '@/components/ui/button';
import * as Divider from '@/components/ui/divider';
import * as PopoverPanel from '@/components/ui/popover-panel';
import { popoverPanelVariants } from '@/components/ui/popover-panel';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { cn } from '@/lib/utils';
import { LANGS, NAV, type NavItem } from '@/data/nav';

/** Menu rows that are links reuse the popover panel's own item skin. */
const { item: menuItemClass } = popoverPanelVariants({ size: 'medium' });

/** The small blue caret that opens every menu row. */
function MenuCaret() {
  return <Icon d={glyph.caretRight} size={9} solid className="text-primary-base" />;
}

/** A menu row that navigates — internal, external, top level or nested. */
function MenuLink({
  entry,
  nested,
  onMouseOver,
}: {
  entry: { label: string; href?: string; external?: boolean };
  nested?: boolean;
  onMouseOver?: () => void;
}) {
  const inner = nested ? (
    <>
      <Icon d={glyph.caretRight} size={8} solid className="mt-1 text-text-soft-400" />
      <span className="text-pretty">{entry.label}</span>
    </>
  ) : (
    <>
      <MenuCaret />
      <span className="min-w-0 flex-1">{entry.label}</span>
    </>
  );

  const className = menuItemClass({
    class: nested ? 'group items-start gap-2.5 px-3 py-2 no-underline!' : 'group no-underline!',
  });

  return entry.external ? (
    <a
      className={className}
      href={entry.href}
      target="_blank"
      rel="noopener"
      onMouseOver={onMouseOver}
    >
      {inner}
    </a>
  ) : (
    <Link className={className} href={entry.href!} onMouseOver={onMouseOver}>
      {inner}
    </Link>
  );
}

function isActive(pathname: string, item: NavItem) {
  if (item.href === '/') return pathname === '/';
  return pathname === item.href || pathname.startsWith(item.href + '/');
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState('en');
  const [menu, setMenu] = useState<string | null>(null);
  const [submenu, setSubmenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Hover intent. Opening is immediate; closing waits, so the pointer can
     travel diagonally from a parent row onto its flyout without the menu
     collapsing underneath it. */
  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openMenu = useCallback(
    (label: string) => {
      cancelClose();
      setMenu(label);
      // `mouseover` bubbles, so hovering a row re-enters this. Keep an open
      // flyout that belongs to this same menu instead of collapsing it.
      setSubmenu((prev) => (prev && prev.startsWith(label + '/') ? prev : null));
    },
    [cancelClose],
  );

  const openSubmenu = useCallback(
    (key: string) => {
      cancelClose();
      setSubmenu(key);
    },
    [cancelClose],
  );

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setMenu(null);
      setSubmenu(null);
    }, 220);
  }, [cancelClose]);

  useEffect(() => cancelClose, [cancelClose]);

  /* Touch taps synthesise mouseenter. Remember the last touch so hover-opening
     is suppressed on those devices, where tapping is the real gesture. */
  const lastTouch = useRef(0);
  const markTouch = useCallback(() => {
    lastTouch.current = Date.now();
  }, []);
  const touchedRecently = useCallback(() => Date.now() - lastTouch.current < 700, []);

  function closeAll() {
    setMenu(null);
    setSubmenu(null);
    setLangOpen(false);
    setMobileOpen(false);
  }

  /** Following any link inside the header closes whatever it was opened from. */
  function onHeaderClick(e: React.MouseEvent<HTMLElement>) {
    if ((e.target as HTMLElement).closest('a')) closeAll();
  }

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (!headerRef.current?.contains(e.target as Node)) {
        setMenu(null);
        setSubmenu(null);
        setLangOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMenu(null);
        setSubmenu(null);
        setLangOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    /* `contents` keeps the sticky <nav> bounded by the page, not the header. */
    <div ref={headerRef} onClick={onHeaderClick} className="contents">
      <header className="relative z-80">
      {/* ── Government utility strip ─────────────────────────────────── */}
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-2 bg-primary-strip px-5">
        <div className="flex items-center gap-3.5 py-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/emblem-white.png"
            alt="State Emblem of India"
            className="block h-8 w-5 shrink-0 object-contain"
          />
          <div className="flex flex-col items-end leading-tight">
            <span className="font-deva text-label-xs text-primary-200">भारत सरकार</span>
            <span className="text-subheading-2xs font-semibold text-static-white">
              GOVERNMENT OF INDIA
            </span>
          </div>
          <Divider.Root
            variant="vertical"
            tone="inverted"
            className="h-6.5 self-auto bg-white-alpha-35"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-deva text-label-xs text-primary-200">गृह मंत्रालय</span>
            <span className="text-subheading-2xs font-semibold text-static-white">
              MINISTRY OF HOME AFFAIRS
            </span>
          </div>
        </div>

        <div className="relative flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => setLangOpen((v) => !v)}
            aria-expanded={langOpen}
            className={cn(
              'flex h-11 items-center gap-2 bg-primary-base px-3.5 outline-none',
              'transition duration-200 ease-out hover:bg-primary-dark',
              'focus-visible:shadow-button-primary-focus',
            )}
          >
            <span className="text-label-sm font-semibold text-static-white">Language</span>
            <Icon d={glyph.language} className="text-static-white" />
          </button>

          <div className="flex items-center gap-2">
            <Button.Root
              variant="neutral"
              mode="stroke"
              size="xsmall"
              asChild
              className="bg-transparent text-static-white ring-white-alpha-35 hover:bg-white-alpha-16 hover:text-static-white hover:ring-white-alpha-35"
            >
              <Link href="/cyber-volunteer/login" className="no-underline!">
                <span className="text-static-white">Login</span>
              </Link>
            </Button.Root>
            <Button.Root
              variant="neutral"
              mode="filled"
              size="xsmall"
              asChild
              className="group bg-bg-white-0 text-primary-base hover:bg-primary-100 hover:text-primary-dark"
            >
              <Link href="/report-crime" className="no-underline!">
                <span className="text-primary-base group-hover:text-primary-dark">Register</span>
              </Link>
            </Button.Root>
          </div>

          {langOpen ? (
            <PopoverPanel.Root size="medium" offset="snug" align="end" className="w-74">
              {LANGS.map((l) => {
                const on = l.key === lang;
                return (
                  <PopoverPanel.Item
                    key={l.key}
                    selected={on}
                    onClick={() => {
                      setLang(l.key);
                      setLangOpen(false);
                    }}
                  >
                    <PopoverPanel.ItemIcon className="w-7.5 text-subheading-2xs uppercase text-text-sub-600">
                      {l.code}
                    </PopoverPanel.ItemIcon>
                    <PopoverPanel.ItemLabel className={l.dev ? 'font-deva' : undefined}>
                      {l.native}
                    </PopoverPanel.ItemLabel>
                    <PopoverPanel.ItemTick selected={on} />
                  </PopoverPanel.Item>
                );
              })}
            </PopoverPanel.Root>
          ) : null}
        </div>
      </div>

      {/* ── Brand bar ─────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-6 border-b border-stroke-soft-200 bg-bg-white-0 px-5 py-3.5">
        <Link href="/" className="flex min-w-0 items-center gap-4.5 no-underline!">
          <ImageSlot
            id="brand-i4c"
            fit="contain"
            placeholder="I4C logo"
            alt="Indian Cyber Crime Coordination Centre"
            className="h-14 w-22.5 shrink-0"
          />
          <ImageSlot
            id="brand-i4c-wordmark"
            fit="contain"
            placeholder="I4C wordmark"
            alt="I4C"
            className="h-14 w-26 shrink-0"
          />
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="font-deva text-title-h6 text-primary-strip">
              राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल
            </span>
            <span className="text-title-h6 font-bold text-text-strong-950">
              National Cyber Crime Reporting Portal
            </span>
          </span>
        </Link>
        <ImageSlot
          id="brand-amrit"
          fit="contain"
          placeholder="Azadi Ka Amrit Mahotsav"
          alt="Azadi Ka Amrit Mahotsav"
          className="h-14 w-20 shrink-0"
        />
      </div>

      </header>

      {/* ── Primary navigation ────────────────────────────────────────── */}
      <nav
        aria-label="Primary"
        className="sticky top-0 z-70 flex min-h-14 items-center justify-between gap-5 border-b border-stroke-soft-200 bg-bg-white-0 px-5 shadow-regular-xs"
      >
        <Button.Root
          variant="neutral"
          mode="stroke"
          size="small"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="lg:hidden"
        >
          Menu
        </Button.Root>

        <div
          className={cn(
            'absolute inset-x-0 top-full z-40 flex-col items-stretch gap-0 border-b border-stroke-soft-200 bg-bg-white-0 p-2 shadow-overlay',
            'lg:static lg:z-auto lg:flex lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none',
            mobileOpen ? 'flex' : 'hidden',
          )}
        >
          {NAV.map((item) => {
            const on = isActive(pathname, item);
            const open = menu === item.label;
            const itemClass = cn(
              'group flex w-full flex-col items-start rounded-8 outline-none',
              'transition duration-200 ease-out hover:text-primary-base',
              'focus-visible:shadow-button-neutral-focus',
              'lg:w-auto lg:items-center',
              on ? 'text-primary-strip' : 'text-text-label-800',
            );
            const labelClass = cn(
              'whitespace-nowrap px-3 py-2 text-paragraph-sm',
              'transition duration-200 ease-out group-hover:text-primary-base',
              on ? 'font-semibold text-primary-strip' : 'font-medium text-text-label-800',
            );
            const underlineClass = cn(
              'h-0.5 w-full rounded-4',
              on ? 'bg-primary-strip' : 'bg-transparent',
            );

            return (
              <div
                key={item.label}
                className="relative"
                onTouchStart={markTouch}
                /* `mouseover`/`mouseout` rather than enter/leave: they bubble,
                   so one pair on the wrapper covers the trigger and the whole
                   flyout, and they fire reliably for synthesised pointers. */
                onMouseOver={() => {
                  // A touch tap also synthesises these; the guard keeps a tap
                  // from opening the menu that the tap's own click then closes.
                  if (item.menu && !touchedRecently()) openMenu(item.label);
                }}
                onMouseOut={(e) => {
                  if (!item.menu || touchedRecently()) return;
                  const next = e.relatedTarget as Node | null;
                  // Moving between rows inside the menu is not a leave.
                  if (next && e.currentTarget.contains(next)) return;
                  scheduleClose();
                }}
              >
                {item.menu ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMenu(open ? null : item.label);
                      setSubmenu(null);
                    }}
                    aria-expanded={open}
                    className={cn(itemClass, 'bg-transparent p-0')}
                  >
                    <span className={labelClass}>{item.label}</span>
                    <span className={underlineClass} />
                  </button>
                ) : (
                  <Link href={item.href} className={cn(itemClass, 'no-underline!')}>
                    <span className={labelClass}>{item.label}</span>
                    <span className={underlineClass} />
                  </Link>
                )}

                {item.menu && open ? (
                  <>
                    {/* Touch and narrow screens: the menu expands in place. */}
                    <PopoverPanel.Root
                      size="medium"
                      offset="default"
                      className="w-73 lg:hidden"
                    >
                      <Accordion.Root
                        variant="menu"
                        marker="plus"
                        type="single"
                        collapsible
                        value={submenu ? [submenu] : []}
                        onValueChange={(next) => setSubmenu(next[0] ?? null)}
                        className="gap-0.5"
                      >
                        {item.menu.map((entry) => {
                          const key = item.label + '/' + entry.label;
                          if (entry.children) {
                            return (
                              <Accordion.Item key={entry.label} value={key}>
                                <Accordion.Trigger className="items-center gap-2.5 text-text-label-800">
                                  <span className="flex items-center gap-2.5">
                                    <MenuCaret />
                                    <span className="min-w-0 flex-1">{entry.label}</span>
                                  </span>
                                  <Accordion.Arrow className="mt-0.5" />
                                </Accordion.Trigger>
                                <Accordion.Content>
                                  <div className="ml-3 flex flex-col gap-1 border-l border-stroke-soft-200 pl-3">
                                    {entry.children.map((child) => (
                                      <MenuLink key={child.label} entry={child} nested />
                                    ))}
                                  </div>
                                </Accordion.Content>
                              </Accordion.Item>
                            );
                          }
                          return <MenuLink key={entry.label} entry={entry} />;
                        })}
                      </Accordion.Root>
                    </PopoverPanel.Root>

                    {/* Pointer: a macOS-style flyout — hovering a parent opens
                        its children in a panel beside it. */}
                    <PopoverPanel.Root
                      size="medium"
                      offset="default"
                      maxHeight="none"
                      className="hidden w-73 overflow-visible lg:flex"
                    >
                      {item.menu.map((entry) => {
                        const key = item.label + '/' + entry.label;
                        if (!entry.children) {
                          return (
                            <MenuLink
                              key={entry.label}
                              entry={entry}
                              onMouseOver={() => setSubmenu(null)}
                            />
                          );
                        }
                        const subOpen = submenu === key;
                        return (
                          <div
                            key={entry.label}
                            className="relative"
                            onMouseOver={() => openSubmenu(key)}
                          >
                            <button
                              type="button"
                              aria-haspopup="menu"
                              aria-expanded={subOpen}
                              onClick={() => setSubmenu(subOpen ? null : key)}
                              onKeyDown={(e) => {
                                if (e.key === 'ArrowRight') {
                                  e.preventDefault();
                                  setSubmenu(key);
                                }
                                if (e.key === 'ArrowLeft') {
                                  e.preventDefault();
                                  setSubmenu(null);
                                }
                              }}
                              data-state={subOpen ? 'selected' : undefined}
                              className={menuItemClass({ class: 'group' })}
                            >
                              <MenuCaret />
                              <span className="min-w-0 flex-1 text-left">{entry.label}</span>
                              <Icon
                                d={glyph.chevronRight}
                                size={14}
                                weight={2.2}
                                className="text-text-soft-400 group-hover:text-text-sub-600"
                              />
                            </button>

                            {subOpen ? (
                              /* The wrapper starts at the parent's right edge so
                                 the pointer never crosses a dead gap. */
                              <div className="absolute left-full top-0 z-50 pl-1">
                                <PopoverPanel.Root
                                  size="medium"
                                  offset="none"
                                  maxHeight="none"
                                  className="w-78"
                                >
                                  {entry.children.map((child) => (
                                    <MenuLink key={child.label} entry={child} nested />
                                  ))}
                                </PopoverPanel.Root>
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </PopoverPanel.Root>
                  </>
                ) : null}
              </div>
            );
          })}
        </div>

        <Button.Root variant="error" mode="stroke" size="small" asChild className="bg-transparent">
          <a href="tel:1930" className="no-underline!">
            <Icon d={glyph.phone} size={14} weight={1.8} className="text-error-base" />
            <span className="whitespace-nowrap text-label-xs font-normal text-error-dark">
              Helpline
            </span>
            <span className="font-mono text-label-sm font-semibold text-error-base">1930</span>
          </a>
        </Button.Root>
      </nav>
    </div>
  );
}

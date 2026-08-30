'use client';

import { useEffect, useRef, useState } from 'react';
import * as Badge from '@/components/ui/badge';
import * as CompactButton from '@/components/ui/compact-button';
import * as IconTile from '@/components/ui/icon-tile';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { cn } from '@/lib/utils';
import { assistantAnswer } from '@/lib/assistant';
import { AI_PROMPTS } from '@/data/portal';

type Message = { from: 'user' | 'ai'; text: string };

export default function AskAi() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  function ask(raw: string) {
    const text = raw.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    setDraft('');
    setTyping(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { from: 'ai', text: assistantAnswer(text) }]);
      setTyping(false);
    }, 700);
  }

  return (
    <div className="pointer-events-none fixed inset-x-6 bottom-6 z-120 flex flex-col items-end gap-3">
      {open ? (
        <div
          role="dialog"
          aria-label="Ask AI"
          className="pointer-events-auto flex w-92 max-w-full flex-col overflow-hidden rounded-20 bg-bg-white-0 shadow-dialog ring-1 ring-inset ring-stroke-soft-200"
        >
          <div className="flex items-center gap-3 border-b border-stroke-soft-100 px-4.5 py-4">
            <IconTile.Root size="small" tone="primary" shape="circle" variant="tinted">
              <Icon d={glyph.sparkles} size={17} weight={1.7} />
            </IconTile.Root>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-label-md text-text-strong-950">Ask AI</span>
              <span className="flex items-center gap-1.5 text-paragraph-xs text-text-sub-600">
                <span className="size-1.5 rounded-full bg-success-base" />
                Portal assistant · online
              </span>
            </div>
            <CompactButton.Root
              variant="ghost"
              size="medium"
              fullRadius
              onClick={() => setOpen(false)}
              aria-label="Close Ask AI"
            >
              <Icon d={glyph.close} size={14} />
            </CompactButton.Root>
          </div>

          <div
            ref={scroller}
            className="thin-scroll flex max-h-80 flex-col gap-3 overflow-y-auto p-4.5"
          >
            {messages.length === 0 ? (
              <>
                <span className="text-pretty text-paragraph-sm text-text-label-800">
                  How can I help? I can guide you through reporting, evidence and complaint status.
                </span>
                <div className="flex flex-col gap-2 pt-0.5">
                  {AI_PROMPTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => ask(p)}
                      className={cn(
                        'group flex items-center gap-2.5 rounded-12 bg-bg-weak-25 px-3.5 py-3',
                        'text-left text-pretty text-paragraph-sm text-text-label-800',
                        'outline-none ring-1 ring-inset ring-transparent transition duration-200 ease-out',
                        'hover:bg-bg-weak-50 hover:text-text-strong-950 hover:ring-stroke-soft-200',
                        'focus-visible:bg-bg-weak-50 focus-visible:shadow-button-neutral-focus',
                      )}
                    >
                      <span className="min-w-0 flex-1">{p}</span>
                      <Icon
                        d={glyph.chevronRight}
                        size={13}
                        weight={2.2}
                        className="text-text-soft-400 transition duration-200 ease-out group-hover:text-primary-base"
                      />
                    </button>
                  ))}
                </div>
              </>
            ) : null}

            {messages.map((m, i) => (
              <div
                key={i}
                className={cn('flex', m.from === 'user' ? 'justify-end' : 'justify-start')}
              >
                <span
                  className={cn(
                    'max-w-5/6 text-pretty rounded-12 px-3.5 py-2.5 text-paragraph-sm',
                    m.from === 'user'
                      ? 'rounded-br-4 bg-primary-base text-static-white'
                      : 'rounded-bl-4 bg-bg-soft-100 text-text-label-800',
                  )}
                >
                  {m.text}
                </span>
              </div>
            ))}

            {typing ? (
              <div className="flex justify-start">
                <span className="rounded-16 rounded-bl-6 bg-bg-weak-25 px-3.5 py-2.5 text-paragraph-sm text-text-soft-400">
                  Typing…
                </span>
              </div>
            ) : null}
          </div>

          <div className="flex flex-col gap-2.5 border-t border-stroke-soft-100 px-4 pb-4 pt-3.5">
            <div className="flex h-11 items-center gap-2 rounded-full bg-bg-weak-25 pl-4 pr-1.5">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    ask(draft);
                  }
                }}
                placeholder="Ask a question…"
                aria-label="Ask AI a question"
                className="h-11 min-w-0 flex-1 bg-transparent text-paragraph-sm text-text-strong-950 outline-none placeholder:text-text-soft-400"
              />
              <CompactButton.Root
                variant="primary"
                size="medium"
                fullRadius
                onClick={() => ask(draft)}
                aria-label="Send"
                className={cn(!draft.trim() && 'bg-bg-sub-300 hover:bg-bg-sub-300')}
              >
                <Icon d={glyph.arrowUp} size={15} weight={2.2} />
              </CompactButton.Root>
            </div>
            <span className="text-pretty text-paragraph-xs text-text-soft-400">
              General guidance only. To report a crime, file a complaint on the portal or call 1930.
            </span>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        data-fab=""
        onClick={() => setOpen((v) => !v)}
        aria-label="Ask AI — get guidance on reporting cyber crime"
        title="Ask AI"
        className={cn(
          'pointer-events-auto relative flex h-13.5 shrink-0 items-center justify-center gap-2.5',
          'rounded-full bg-primary-base px-5.5 shadow-fab outline-none',
          'transition duration-200 ease-out hover:bg-primary-dark',
          'focus-visible:shadow-button-primary-focus',
        )}
      >
        {!open ? (
          <span
            data-fab-ring=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full"
          />
        ) : null}
        <Icon d={glyph.sparkles} size={22} weight={1.7} className="relative text-static-white" />
        {!open && messages.length === 0 ? (
          <Badge.Root
            color="error"
            variant="filled"
            size="small"
            square
            className="absolute -right-1 -top-1 ring-2 ring-bg-white-0"
          >
            1
          </Badge.Root>
        ) : null}
        <span className="relative text-label-md text-static-white whitespace-nowrap">Ask AI</span>
      </button>
    </div>
  );
}

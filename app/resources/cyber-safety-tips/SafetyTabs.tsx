'use client';

import { useState } from 'react';
import * as Tabs from '@/components/ui/tabs';
import * as Card from '@/components/ui/card';
import { SAFETY_TIPS } from '@/data/portal';

const clean = (t: string) => t.replace(/^\d+\.\s*/, '');
const short = (t: string) =>
  clean(t)
    .replace(/^Cyber awareness and hygiene for\s*/i, '')
    .replace(/^Cyber security and hygiene for\s*/i, '')
    .replace(/^./, (c) => c.toUpperCase());

export default function SafetyTabs() {
  const [tab, setTab] = useState('0');

  return (
    <Tabs.Root
      mode="tabs"
      value={tab}
      onValueChange={setTab}
      className="flex max-w-form flex-col gap-4"
    >
      <Tabs.List label="Cyber safety tips by audience">
        {SAFETY_TIPS.map((t, i) => (
          <Tabs.Trigger key={t.title} value={String(i)}>
            {short(t.title)}
            <Tabs.Count>{t.items.length}</Tabs.Count>
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {SAFETY_TIPS.map((t, i) => (
        <Tabs.Content key={t.title} value={String(i)}>
          <Card.Root padding="roomy">
            <Card.Body className="gap-3.5">
              <h2 className="text-pretty text-title-h6 text-text-heading-900">{clean(t.title)}</h2>
              <div data-step-panel="" className="grid gap-x-6 md:grid-cols-2">
                {t.items.map((text, n) => (
                  <div
                    key={text}
                    className="flex gap-3.5 border-t border-stroke-soft-100 px-1 py-3.5"
                  >
                    <span className="shrink-0 font-mono text-label-xs leading-7 text-text-disabled-300">
                      {String(n + 1).padStart(2, '0')}
                    </span>
                    <span className="text-pretty text-paragraph-sm text-text-label-800">{text}</span>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card.Root>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}

'use client';

import * as Accordion from '@/components/ui/accordion';
import { FAQS } from '@/data/portal';

export default function FaqList() {
  return (
    <Accordion.Root
      type="single"
      collapsible
      variant="list"
      marker="chevron"
      className="max-w-form overflow-hidden rounded-12 ring-1 ring-inset ring-stroke-soft-200"
    >
      {FAQS.map((f, i) => (
        <Accordion.Item key={f.q} value={String(i)}>
          <Accordion.Trigger>
            {f.q}
            <Accordion.Arrow className="mt-1" />
          </Accordion.Trigger>
          <Accordion.Content>
            <div className="flex flex-col gap-2.5">
              {f.a.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

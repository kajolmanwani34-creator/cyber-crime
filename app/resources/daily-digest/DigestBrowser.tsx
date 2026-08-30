'use client';

import { useState } from 'react';
import * as Card from '@/components/ui/card';
import * as Input from '@/components/ui/input';
import * as Label from '@/components/ui/label';
import * as Button from '@/components/ui/button';
import * as Badge from '@/components/ui/badge';
import * as EmptyState from '@/components/ui/empty-state';
import * as Pagination from '@/components/ui/pagination';
import { usePagination } from '@/components/ui/pagination';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';

const DIGESTS = [24, 21, 20, 19, 18, 17, 14, 13, 12, 11, 10, 7].map((d, i) => ({
  day: String(d).padStart(2, '0'),
  month: 'August',
  year: '2026',
  cd: 934 - i,
  title: `Daily digest — ${String(d).padStart(2, '0')} August 2026`,
}));

const DIGEST_URL = 'https://cybercrime.gov.in/Webform/daily-digest.aspx';
const TOTAL_PAGES = 12;

export default function DigestBrowser() {
  const [from, setFrom] = useState('2026-01-28');
  const [to, setTo] = useState('2026-08-25');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const shown = query.trim()
    ? DIGESTS.filter((d) => d.title.toLowerCase().includes(query.trim().toLowerCase()))
    : DIGESTS;

  const entries = usePagination({ page, total: TOTAL_PAGES });

  return (
    <>
      <Card.Root padding="compact">
        <Card.Body className="flex-row flex-wrap items-end gap-4 px-5 py-4.5">
          <div className="flex flex-col gap-1.5">
            <Label.Root size="small" htmlFor="digest-from">
              Digest from date
            </Label.Root>
            <Input.Root size="small" className="w-44">
              <Input.Wrapper>
                <Input.Input
                  id="digest-from"
                  type="date"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                />
              </Input.Wrapper>
            </Input.Root>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label.Root size="small" htmlFor="digest-to">
              Digest to date
            </Label.Root>
            <Input.Root size="small" className="w-44">
              <Input.Wrapper>
                <Input.Input
                  id="digest-to"
                  type="date"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                />
              </Input.Wrapper>
            </Input.Root>
          </div>

          <div className="flex min-w-56 flex-1 flex-col gap-1.5">
            <Label.Root size="small" htmlFor="digest-q">
              Title / description
            </Label.Root>
            <Input.Root size="small">
              <Input.Wrapper>
                <Input.Input
                  id="digest-q"
                  type="text"
                  placeholder="Search digests"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </Input.Wrapper>
            </Input.Root>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button.Root type="button" size="small">
              Search
            </Button.Root>
            <Button.Root asChild variant="primary" mode="stroke" size="small">
              <a href={DIGEST_URL} target="_blank" rel="noopener">
                View old daily digest
              </a>
            </Button.Root>
          </div>
        </Card.Body>
      </Card.Root>

      {shown.length === 0 ? (
        <EmptyState.Root
          icon={<Icon d={glyph.documentPlain} />}
          title="No digests match your search"
          description="Try a different title, or clear the search to see every daily digest."
          action={
            <Button.Root type="button" variant="neutral" mode="stroke" size="small" onClick={() => setQuery('')}>
              Clear search
            </Button.Root>
          }
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((d) => (
            <Card.Root key={d.cd} asChild interactive variant="tinted" padding="roomy">
              <a href={DIGEST_URL} target="_blank" rel="noopener">
                <Card.Body className="gap-3.5">
                  <span className="text-subheading-xs uppercase text-text-sub-600">
                    {d.day} {d.month} {d.year}
                  </span>
                  <span className="text-pretty text-title-h5 text-text-heading-900">{d.title}</span>
                  <div className="mt-auto flex items-center gap-2.5 pt-1.5">
                    <Badge.Root variant="stroke" color="neutral">
                      PDF
                    </Badge.Root>
                    <span className="text-paragraph-sm text-text-sub-600">CD-{d.cd}</span>
                    <Icon
                      d={glyph.chevronRight}
                      size={14}
                      weight={2.4}
                      className="ml-auto text-primary-base"
                    />
                  </div>
                </Card.Body>
              </a>
            </Card.Root>
          ))}
        </div>
      )}

      <Pagination.Root label="Digest pages">
        <Pagination.PrevButton
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        />
        {entries.map((entry, i) =>
          entry === 'ellipsis' ? (
            <Pagination.Ellipsis key={`ellipsis-${i}`} />
          ) : (
            <Pagination.Item
              key={entry}
              current={entry === page}
              onClick={() => setPage(entry)}
            >
              {entry}
            </Pagination.Item>
          ),
        )}
        <Pagination.NextButton
          disabled={page === TOTAL_PAGES}
          onClick={() => setPage((p) => Math.min(TOTAL_PAGES, p + 1))}
        />
      </Pagination.Root>
    </>
  );
}

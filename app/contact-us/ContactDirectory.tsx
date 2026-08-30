'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/button';
import * as DefinitionTable from '@/components/ui/definition-table';
import * as EmptyState from '@/components/ui/empty-state';
import * as Page from '@/components/ui/page';
import * as Select from '@/components/ui/select';
import { Icon } from '@/components/ui/icon';
import { glyph } from '@/components/ui/glyph';
import { CONTACTS } from '@/data/portal';

const ALL = 'All states and UTs';

/** Map pin — outline and its centre ring as one 24-box path. */
export default function ContactDirectory() {
  const [filter, setFilter] = useState<string>('');

  const shown = filter ? CONTACTS.filter((c) => c.state === filter) : CONTACTS;
  const options = [ALL, ...CONTACTS.map((c) => c.state)];

  return (
    <>
      <Page.Header
        size="small"
        title="Nodal Cyber Cell & Grievance Officers"
        blurb="State and Union Territory nodal officers, as published on the National Cyber Crime Reporting Portal."
        actions={
          <>
            <Button.Root asChild variant="neutral" mode="stroke" size="medium">
              <a
                href="/contact_detail_24082026182955.pdf"
                download
                className="no-underline hover:no-underline"
              >
                <Button.Icon as={Icon} d={glyph.download} />
                Download PDF
              </a>
            </Button.Root>

            <Select.Root
              value={filter || null}
              onChange={(value) => setFilter(value === ALL ? '' : value)}
              options={options}
              placeholder={ALL}
              label="Filter by state or UT"
              maxHeight={280}
              icon={<Icon d={glyph.mapPin} size={16} weight={1.7} />}
              className="w-full sm:w-64"
            />
          </>
        }
      />

      {shown.length === 0 ? (
        <EmptyState.Root
          icon={<Icon d={glyph.mapPin} size={20} />}
          title="No officers listed for that state"
          description="No nodal or grievance officer is published for the selected state or Union Territory."
          action={
            <Button.Root variant="neutral" mode="stroke" size="small" onClick={() => setFilter('')}>
              Show all states and UTs
            </Button.Root>
          }
        />
      ) : (
        <DefinitionTable.Root>
          {shown.map((c) => (
            <DefinitionTable.Row key={c.state} columns={3}>
              <DefinitionTable.Cell className="flex-row items-baseline gap-2.5">
                <span className="shrink-0 font-mono text-label-2xs text-text-sub-600">{c.no}</span>
                <span className="text-pretty text-label-lg text-text-heading-900">{c.state}</span>
              </DefinitionTable.Cell>

              <DefinitionTable.Cell label="Nodal officer">
                <span className="text-label-sm text-text-heading-900">{c.nodalName}</span>
                <span className="text-paragraph-xs text-text-sub-600">{c.nodalRank}</span>
                <a href={`mailto:${c.nodalEmail}`} className="break-all text-paragraph-xs">
                  {c.nodalEmail}
                </a>
              </DefinitionTable.Cell>

              <DefinitionTable.Cell label="Grievance officer">
                <span className="text-label-sm text-text-heading-900">{c.grName}</span>
                <span className="text-paragraph-xs text-text-sub-600">{c.grRank}</span>
                <div className="flex flex-wrap gap-3">
                  <span className="font-mono text-paragraph-xs text-text-heading-900">
                    {c.grPhone}
                  </span>
                  <a href={`mailto:${c.grEmail}`} className="break-all text-paragraph-xs">
                    {c.grEmail}
                  </a>
                </div>
              </DefinitionTable.Cell>
            </DefinitionTable.Row>
          ))}
        </DefinitionTable.Root>
      )}
    </>
  );
}

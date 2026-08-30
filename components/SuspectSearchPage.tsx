import SuspectSearch from './SuspectSearch';
import * as Card from '@/components/ui/card';
import * as LinkButton from '@/components/ui/link-button';
import * as Page from '@/components/ui/page';

export default function SuspectSearchPage({ web }: { web: boolean }) {
  return (
    <Page.Root>
      <Page.Header
        align="center"
        eyebrow="Suspect repository"
        title={web ? 'Suspect search — website / app' : 'Suspect search'}
        blurb="This repository of suspect identifiers has been created on the basis of multiple complaints filed by citizens for cyber crimes on this portal."
      >
        <div className="mt-1.5 flex justify-center">
          <LinkButton.Root asChild size="small">
            <a
              href={
                web
                  ? 'https://cybercrime.gov.in/Webform/suspect_search_websites.aspx'
                  : 'https://cybercrime.gov.in/Webform/suspect_search_repository.aspx'
              }
              target="_blank"
              rel="noopener"
            >
              Open on cybercrime.gov.in
            </a>
          </LinkButton.Root>
        </div>
      </Page.Header>

      <SuspectSearch web={web} />

      <Card.Root
        asChild
        variant="tinted"
        padding="none"
        className="mx-auto w-full max-w-4xl gap-2 px-5 py-4"
      >
        <aside>
          <span className="text-label-sm text-text-heading-900">Disclaimer</span>
          <span className="text-pretty text-paragraph-sm text-text-sub-600">
            This search database is created on the basis of cyber crime complaints received from the
            public. The Indian Cybercrime Coordination Centre (I4C) does not certify the authenticity
            of complaints, which are a matter of investigation with local police authorities. The
            database is not complete, as cyber criminals rapidly create, change and dispose of such
            identifiers, and grows with increased reporting. User discretion is advised. If you
            disagree with the mention of a particular identifier, write to
            cyberdost[at]mha[dot]gov[dot]in explaining and substantiating the claim.
          </span>
        </aside>
      </Card.Root>
    </Page.Root>
  );
}

import type { Metadata } from 'next';
import * as Alert from '@/components/ui/alert';
import * as Card from '@/components/ui/card';
import * as Page from '@/components/ui/page';
import { UNLAWFUL_CATS } from '@/data/portal';

export const metadata: Metadata = {
  title: 'What is Unlawful Content',
  description: 'Broad categories of content that violate laws in force in India.',
};

export default function UnlawfulContentPage() {
  return (
    <Page.Root width="form">
      <Page.Header
        eyebrow="Cyber volunteer"
        title="What is unlawful content"
        blurb="In general, content that violates any law in force in India. Such content may fall under the following broad categories."
        size="small"
      />

      <div className="flex flex-col gap-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {UNLAWFUL_CATS.map((u) => (
            <Card.Root key={u.n} padding="compact">
              <Card.Body className="flex-row items-center gap-3">
                <span className="w-5.5 shrink-0 font-mono text-paragraph-xs text-text-sub-600">
                  {u.n}
                </span>
                <span className="text-pretty text-paragraph-sm text-text-sub-600">{u.text}</span>
              </Card.Body>
            </Card.Root>
          ))}
        </div>

        <Alert.Root variant="lighter" status="error" size="large">
          <Alert.Content>
            <span className="text-label-sm">Child sexual abuse material</span>
            <span className="text-pretty text-paragraph-sm">
              A separate section, &ldquo;Report child / women related crime&rdquo;, is provided on the
              portal for reporting such content.
            </span>
          </Alert.Content>
        </Alert.Root>

        <Alert.Root variant="lighter" status="information" size="large">
          <Alert.Content>
            <span className="text-pretty text-paragraph-sm">
              For all other categories of unlawful content, you are welcome to register as a volunteer
              and support law enforcement agencies in dealing with such content.
            </span>
            <span className="text-paragraph-xs">
              Volunteers are advised to study Article 19 of the Constitution of India.
            </span>
          </Alert.Content>
        </Alert.Root>
      </div>
    </Page.Root>
  );
}

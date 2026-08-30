import Link from 'next/link';
import * as Button from '@/components/ui/button';
import * as Page from '@/components/ui/page';

export default function NotFound() {
  return (
    <Page.Root>
      <Page.Header
        eyebrow="Error 404"
        title="Page not found"
        blurb="The page you are looking for has moved or does not exist on this portal."
        size="small"
      />
      <div className="flex flex-wrap gap-2.5">
        <Button.Root asChild variant="primary" mode="filled" size="medium">
          <Link href="/">Go to the home page</Link>
        </Button.Root>
        <Button.Root asChild variant="neutral" mode="stroke" size="medium">
          <Link href="/report-crime">Report a cyber crime</Link>
        </Button.Root>
      </div>
    </Page.Root>
  );
}

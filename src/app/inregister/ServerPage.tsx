// What the server drew: its first styles and early press, then the page itself. React keeps both as they came.
import type { Ref } from 'react';

const ServerPage = ({
  drawn,
  host,
}: {
  drawn?: { head: string; html: string };
  host?: Ref<HTMLDivElement>;
}) => (
  <>
    <div
      hidden
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: drawn?.head ?? '' }}
    />
    <div
      ref={host}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: drawn?.html ?? '' }}
    />
  </>
);

export default ServerPage;

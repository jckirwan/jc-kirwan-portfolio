'use client';
// The host of `home-page` in inregister/definition. The server draws the page with its content, and the browser takes
// that drawing over with the same answers, so nothing is asked for or drawn twice.
import { useEffect, useRef, useState } from 'react';
import type { Answers } from './content';
import ServerPage from './ServerPage';

// Each side loads only its own half. Next.js drops the other when it builds. The browser's half comes with the page's
// first scripts and is run after the first paint, in a turn of its own, so the two do not hold the page still as one.
const server =
  typeof window === 'undefined'
    ? (require('./drawn') as typeof import('./drawn'))
    : undefined;
const browser =
  typeof window === 'undefined'
    ? undefined
    : () => require('./live') as typeof import('./live');

const HomePage = ({ answers }: { answers: Answers }) => {
  const host = useRef<HTMLDivElement>(null);
  // The browser keeps the HTML the server wrote, so the drawing is sent once and not twice.
  const [drawn] = useState(() => server?.drawnHome(answers));

  useEffect(
    () => browser?.().takeOver(host.current!, answers),
    // Taken over once: new answers come with a new page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return <ServerPage drawn={drawn} host={host} />;
};

export default HomePage;

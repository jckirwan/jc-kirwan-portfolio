import { Fraunces, Instrument_Sans, JetBrains_Mono } from 'next/font/google';

import { ReactNode } from 'react';

const display = Fraunces({
  subsets: ['latin'],
  variable: '--face-display',
  axes: ['opsz'],
});
const body = Instrument_Sans({ subsets: ['latin'], variable: '--face-body' });
// Its letters are as wide as Courier New's, so nothing moves when it arrives. The stand-in Next.js makes from Arial is wider.
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--face-mono',
  adjustFontFallback: false,
  fallback: ['Courier New', 'monospace'],
});

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

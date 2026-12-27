import '@inregister/release/ir-atoms.css';
import '../inregister/web/brands.css';
import './globals.css';
import { Fraunces, Instrument_Sans, JetBrains_Mono } from 'next/font/google';

import { ReactNode } from 'react';

const display = Fraunces({
  subsets: ['latin'],
  variable: '--face-display',
  axes: ['opsz'],
});
const body = Instrument_Sans({ subsets: ['latin'], variable: '--face-body' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--face-mono' });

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

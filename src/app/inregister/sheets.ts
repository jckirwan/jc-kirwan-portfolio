// The site's whole stylesheets, in their order. Next.js would link them in the head, and a browser then paints nothing until
// they have come. So the page carries the styles of its first paint, and these follow: see `drawn.ts` and `styles/[sheet]`.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const sheet = (name: string, css: string) => {
  // The address changes with the text, so a browser may keep the file for good.
  const hash = createHash('sha256').update(css).digest('hex').slice(0, 12);
  return { file: `${name}.${hash}.css`, css };
};

// Each path is written out, so the build knows to send the file along.
const SHEETS = [
  sheet(
    'atoms',
    readFileSync(
      join(process.cwd(), 'node_modules/@inregister/release/web/ir-atoms.css'),
      'utf8',
    ),
  ),
  sheet(
    'brands',
    readFileSync(join(process.cwd(), 'src/inregister/web/brands.css'), 'utf8'),
  ),
  sheet(
    'site',
    readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8'),
  ),
].map((one) => ({ ...one, href: `/styles/${one.file}` }));

export default SHEETS;

import type { Metadata } from 'next';
import { renderPageToHtml } from '@inregister/release/server';
import definition from '../inregister/web/definition.json';
import words from './inregister/words';
import HomePage from './inregister/HomePage';

export const metadata: Metadata = { title: words['site.title'] };

// The page as it first looks, drawn on the server before the content has been asked for.
const html = renderPageToHtml({
  definition: definition as never,
  page: 'home-page',
});

const Home = () => (
  <main>
    <HomePage html={html} />
  </main>
);

export default Home;

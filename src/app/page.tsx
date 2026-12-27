import type { Metadata } from 'next';
import { fetchAnswers } from './inregister/content';
import { EARLY_TAP } from './inregister/early-tap';
import words from './inregister/words';
import HomePage from './inregister/HomePage';

export const metadata: Metadata = {
  title: words['site.title'],
  description: words['site.description'],
};

// The page is drawn again with new content at most once a minute, with no deploy.
export const revalidate = 60;

// What is on the screen at first. The resume is behind a button, so the browser asks for it once the page is up.
const FIRST = [
  'content.caseStudies',
  'content.workSamples',
  'content.sideQuests',
] as const;

const Home = async () => (
  <main>
    <script dangerouslySetInnerHTML={{ __html: EARLY_TAP }} />
    <HomePage answers={await fetchAnswers(FIRST)} />
  </main>
);

export default Home;

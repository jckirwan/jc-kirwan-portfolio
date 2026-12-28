// The page as HTML with its content in it, and the styles of its first paint. Used on the server only.
import {
  earlyPress,
  firstStyles,
  fromContentfulRichText,
  renderPageToHtml,
} from '@inregister/release/server';
import definition from '../../inregister/web/definition.json';
import type { Answers } from './content';
import { createMappers } from './maps';
import SHEETS from './sheets';

const mappers = createMappers(fromContentfulRichText);

// Everything a phone needs to show the page and to open a card, before any other file has come.
const ready = (html: string) => ({
  html,
  head: firstStyles({ html, sheets: SHEETS }).tags + earlyPress(),
});

export const drawnHome = (answers: Answers) =>
  ready(
    renderPageToHtml({
      definition: definition as never,
      page: 'home-page',
      data: Object.fromEntries(
        Object.entries(definition.entries['home-page'].data)
          .filter(([, { call }]) => call in answers)
          .map(([name, { call, map }]) => [
            name,
            mappers[map as keyof typeof mappers](
              answers[call as keyof Answers],
            ),
          ]),
      ),
    }),
  );

export const drawnNotFound = () =>
  ready(
    renderPageToHtml({
      definition: definition as never,
      page: 'not-found-page',
    }),
  );

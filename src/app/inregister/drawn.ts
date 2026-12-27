// The page as HTML with its content in it. Used on the server only.
import {
  fromContentfulRichText,
  renderPageToHtml,
} from '@inregister/release/server';
import definition from '../../inregister/web/definition.json';
import type { Answers } from './content';
import { createMappers } from './maps';

const mappers = createMappers(fromContentfulRichText);

export const drawnHome = (answers: Answers): string =>
  renderPageToHtml({
    definition: definition as never,
    page: 'home-page',
    data: Object.fromEntries(
      Object.entries(definition.entries['home-page'].data)
        .filter(([, { call }]) => call in answers)
        .map(([name, { call, map }]) => [
          name,
          mappers[map as keyof typeof mappers](answers[call as keyof Answers]),
        ]),
    ),
  });

export const drawnNotFound = (): string =>
  renderPageToHtml({
    definition: definition as never,
    page: 'not-found-page',
  });

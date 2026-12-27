import { renderPageToHtml } from '@inregister/release/server';
import definition from '../inregister/web/definition.json';

// The page is `not-found-page` in inregister/definition, drawn on the server by InRegisterAi's blocks.
const NotFound = () => (
  <div
    dangerouslySetInnerHTML={{
      __html: renderPageToHtml({
        definition: definition as never,
        page: 'not-found-page',
      }),
    }}
  />
);

export default NotFound;

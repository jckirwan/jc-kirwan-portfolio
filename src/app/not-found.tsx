'use client';
// The page is `not-found-page` in inregister/definition, drawn on the server by InRegisterAi's blocks. It needs no code
// in the browser, which keeps the HTML the server wrote.
import ServerPage from './inregister/ServerPage';

const drawn =
  typeof window === 'undefined'
    ? (
        require('./inregister/drawn') as typeof import('./inregister/drawn')
      ).drawnNotFound()
    : undefined;

const NotFound = () => <ServerPage drawn={drawn} />;

export default NotFound;

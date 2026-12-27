'use client';
// The page is `not-found-page` in inregister/definition, drawn on the server by InRegisterAi's blocks. It needs no code
// in the browser, which keeps the HTML the server wrote.
const html =
  typeof window === 'undefined'
    ? (
        require('./inregister/drawn') as typeof import('./inregister/drawn')
      ).drawnNotFound()
    : '';

const NotFound = () => (
  <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
);

export default NotFound;

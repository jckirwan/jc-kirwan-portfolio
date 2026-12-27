'use client';
// The host of `home-page` in inregister/definition: it hands InRegisterAi the way to load the content, and lets it
// draw the page. With NEXT_PUBLIC_INREGISTER_URL set, the page also follows that registry, so an accepted change to
// the brand or the page reaches it with no build.
import { useEffect, useRef } from 'react';
import definition from '../../inregister/web/definition.json';
import { createClient } from '../../inregister/contract/client';

const PAGE = 'home-page';
const REGISTRY = process.env.NEXT_PUBLIC_INREGISTER_URL;

type PageElement = HTMLElement & { contract: unknown; definition: unknown };

const draw = async (host: HTMLElement, live: () => boolean) => {
  const [ir, { mappers }] = await Promise.all([
    import('@inregister/release/core'),
    import('./maps'),
    import('../../inregister/web/blocks.js'),
  ]);
  if (!live()) return () => {};
  ir.useDefinition(definition as never);
  ir.definePage();

  const layer = ir.createContractLayer({
    ...(definition.contract as object),
    // A read-only delivery token, meant to be public: the browser sends it.
    client: createClient({
      baseUrl: '',
      settings: {
        'contentful.url': 'https://cdn.contentful.com',
        'contentful.space': process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID,
        'contentful.environment':
          process.env.NEXT_PUBLIC_CONTENTFUL_ENVIRONMENT_ID,
      },
      secrets: {
        'contentful.token': process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN,
      },
    }),
    mappers,
    plan: definition.plan,
  } as never);

  const page = document.createElement('ir-page') as PageElement;
  page.setAttribute('page', PAGE);
  page.contract = layer;
  // Takes the place of the server's drawing. Each call's answer then fills only the parts that read it.
  host.replaceChildren(page);

  if (!REGISTRY) return () => page.remove();

  const brands = document.head.appendChild(document.createElement('style'));
  const stop = ir.followDefinition(REGISTRY, {
    built: definition as never,
    onApp: ({ contract, plan }: any) => layer.setContract(contract, plan),
    onDefinition: (next: unknown) => {
      page.definition = next;
    },
    onState: ({ key, value }: any) => {
      if (key === 'brands') brands.textContent = value;
    },
  } as never);
  return () => {
    stop();
    brands.remove();
    page.remove();
  };
};

const HomePage = ({ html }: { html: string }) => {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    const drawn = draw(host.current!, () => live);
    drawn.catch((error) => console.error(error));
    return () => {
      live = false;
      drawn.then((stop) => stop()).catch(() => {});
    };
  }, []);

  return <div ref={host} dangerouslySetInnerHTML={{ __html: html }} />;
};

export default HomePage;

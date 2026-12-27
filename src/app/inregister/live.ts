// Makes the server's drawing a live page. Loaded by the browser only: see HomePage.
import * as ir from '@inregister/release/core';
import '../../inregister/web/blocks.js';
import definition from '../../inregister/web/definition.json';
import { contentClient, type Answers } from './content';
import { pressEarlyTap } from './early-tap';
import { createMappers } from './maps';

const PAGE = 'home-page';
const REGISTRY = process.env.NEXT_PUBLIC_INREGISTER_URL;

type PageElement = HTMLElement & { contract: unknown; definition: unknown };

/** Takes over the drawing inside `host`, and gives back how to stop. */
export const takeOver = (host: HTMLElement, answers: Answers) => {
  ir.useDefinition(definition as never);

  const layer = ir.createContractLayer({
    ...(definition.contract as object),
    client: contentClient(),
    mappers: createMappers(ir.fromContentfulRichText),
    plan: definition.plan,
  } as never);

  for (const [call, answer] of Object.entries(answers))
    layer.prime(call, undefined, answer);

  // The server's drawing becomes the live page: what it drew moves into the element that keeps it up to date.
  const drawn = host.firstElementChild!;
  const page = document.createElement('ir-page') as PageElement;
  for (const { name, value } of drawn.attributes)
    page.setAttribute(name, value);
  page.setAttribute('page', PAGE);
  page.append(...drawn.childNodes);
  ir.definePage();
  customElements.upgrade(page);
  page.contract = layer;
  host.replaceChildren(page);
  // The page draws at the end of this turn, so the rest waits for the next one.
  setTimeout(() => {
    pressEarlyTap();
    // The server's answers may be older than Contentful's, so every visit asks again. What is shown stays until a newer
    // answer comes, and only what changed is drawn.
    layer.invalidate(Object.keys(answers));
  });

  // The drawing stays when this stops, so it can be taken over again, as React does twice in development.
  if (!REGISTRY) return () => {};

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
  };
};

// Makes the server's drawing a live page. Loaded by the browser only: see HomePage.
import * as ir from '@inregister/release/core';
import '../../inregister/web/blocks.js';
import definition from '../../inregister/web/definition.json';
import { contentClient, type Answers } from './content';
import { heldBack } from './later';
import { createMappers } from './maps';

const REGISTRY = process.env.NEXT_PUBLIC_INREGISTER_URL;

// What the resume reads. It is behind a button, and in print.
const LATER: ReadonlySet<string> = new Set([
  'content.skills',
  'content.workExperience',
  'content.references',
]);

// The first sign of a visitor: the resume is asked for then, and drawn in the next quiet turns.
const HERE = ['pointermove', 'scroll', 'touchstart'] as const;
// A visitor who presses, types or prints is not kept waiting for a quiet turn.
const NOW = ['pointerdown', 'keydown', 'beforeprint'] as const;

type PageElement = HTMLElement & { contract: unknown; definition: unknown };

/** Takes over the drawing inside `host` once the whole stylesheets are there, and gives back how to stop. */
export const takeOver = (host: HTMLElement, answers: Answers) => {
  let stop: (() => void) | undefined;
  let stopped = false;
  ir.stylesReady().then(() => {
    if (!stopped) stop = start(host, answers);
  });
  return () => {
    stopped = true;
    stop?.();
  };
};

const start = (host: HTMLElement, answers: Answers) => {
  ir.useDefinition(definition as never);

  const later = heldBack(contentClient(), LATER);
  const layer = ir.createContractLayer({
    ...(definition.contract as object),
    client: later.client,
    mappers: createMappers(ir.fromContentfulRichText),
    plan: definition.plan,
  } as never);

  for (const [call, answer] of Object.entries(answers))
    layer.prime(call, undefined, answer);

  // The server wrote the page inside the element that keeps it up to date, which wakes here. A card opened before now stays
  // open.
  const page = host.querySelector('ir-page') as PageElement;
  ir.definePage();
  page.contract = layer;
  // Nothing on the screen reads the resume, so it waits for a visitor. A page nobody uses never asks for it.
  const options = { capture: true, passive: true } as const;
  const quit = () => {
    for (const sign of HERE) removeEventListener(sign, here, options);
    for (const sign of NOW) removeEventListener(sign, now, options);
  };
  const here = () => {
    for (const sign of HERE) removeEventListener(sign, here, options);
    later.start();
  };
  const now = () => {
    quit();
    later.hurry();
  };
  for (const sign of HERE) addEventListener(sign, here, options);
  for (const sign of NOW) addEventListener(sign, now, options);
  // A press that came before the page woke has already opened a window.
  if (host.querySelector('dialog[open]')) now();
  // The page wakes over a few short turns and then draws, with `data-ir-drawing` on it until it has. The rest waits for that.
  // The server's answers may be older than Contentful's, so every visit asks again. What is shown stays until a newer answer
  // comes, and only what changed is drawn.
  const askAgain = () => layer.invalidate(Object.keys(answers));
  // The drawing stays when this stops, so it can be taken over again, as React does twice in development.
  if (!REGISTRY) return quit;

  // After the whole stylesheets, which stand beside the drawing, so a live change wins over what was built.
  const brands = document.createElement('style');
  host.previousElementSibling!.append(brands);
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
    quit();
    stop();
    brands.remove();
  };
};

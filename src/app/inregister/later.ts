// Holds back the calls nothing on the screen reads yet, such as the resume's behind its button. Their answers draw a great
// deal that nobody sees, and drawn while the page wakes, that work kept a slow processor from answering a press.
import type { contentClient } from './content';

type Client = ReturnType<typeof contentClient>;

/** A turn when the browser has nothing else to do. */
const quiet = () =>
  new Promise<void>((resolve) => {
    if (typeof requestIdleCallback === 'function')
      requestIdleCallback(() => resolve(), { timeout: 2000 });
    else setTimeout(resolve, 200);
  });

/**
 * The same client, with the `held` calls kept until `start` is called. They are then all asked at once, and each answer
 * is given in a quiet turn of its own, so the page draws them one after another and can answer a press between two.
 * `hurry` starts too, and gives them without waiting.
 */
export const heldBack = (client: Client, held: ReadonlySet<string>) => {
  let begin!: () => void;
  const begun = new Promise<void>((resolve) => (begin = resolve));
  let rush!: () => void;
  const rushed = new Promise<void>((resolve) => (rush = resolve));
  let last: Promise<unknown> = begun;

  const call = ((name, input, init) => {
    if (!held.has(name)) return client.call(name, input, init);
    // All are asked at once, so only the drawing waits its turn.
    const answer = begun.then(() => client.call(name, input, init));
    answer.catch(() => {});
    const turn = last
      .catch(() => {})
      .then(() => Promise.race([quiet(), rushed]))
      .then(() => answer);
    last = turn;
    return turn;
  }) as Client['call'];

  return {
    client: { ...client, call },
    start: begin,
    hurry: () => {
      rush();
      begin();
    },
  };
};

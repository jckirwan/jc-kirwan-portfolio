// The site's way to Contentful, used by the server to draw the page and by the browser for anything the server could not get.
import { createClient, type Calls } from '../../inregister/contract/client';

export const contentClient = () =>
  createClient({
    baseUrl: '',
    settings: {
      'contentful.url': 'https://cdn.contentful.com',
      'contentful.space': process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID,
      'contentful.environment':
        process.env.NEXT_PUBLIC_CONTENTFUL_ENVIRONMENT_ID,
    },
    // A read-only delivery token, meant to be public: the browser may send it.
    secrets: {
      'contentful.token': process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN,
    },
  });

export type Answers = Partial<Record<keyof Calls, unknown>>;

// The page reads an entry's id and fields, so the rest of what Contentful says about each is not sent to the browser.
const lean = (node: any): any => {
  if (Array.isArray(node)) return node.map(lean);
  if (!node || typeof node !== 'object') return node;
  return Object.fromEntries(
    Object.entries(node).map(([key, value]: [string, any]) => [
      key,
      key === 'sys' ? { id: value.id, type: value.type } : lean(value),
    ]),
  );
};

// Asks for each call once. One that fails is left out, and the browser then asks for it itself.
export const fetchAnswers = async (
  calls: readonly (keyof Calls)[],
): Promise<Answers> => {
  const client = contentClient();
  const answers = await Promise.all(
    calls.map(async (call) => {
      try {
        const { items, includes } = (await client.call(call)) as any;
        return [
          [call, lean({ items, ...(includes && { includes }) })],
        ] as const;
      } catch (error) {
        console.error(`Contentful did not answer ${call}.`, error);
        return [];
      }
    }),
  );
  return Object.fromEntries(answers.flat());
};

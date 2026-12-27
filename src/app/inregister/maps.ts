// The maps the home page names (inregister/definition/contract/maps.json): each turns one Contentful answer into the
// shape the blocks draw.
import { fromContentfulRichText } from '@inregister/release/core';
import words from './words';

const PICTURE_HOSTS = ['images.ctfassets.net'];

// Contentful answers with links beside the assets they point to, so they are joined here.
const resolveLinks = (response: any): any[] => {
  const assets = new Map(
    (response?.includes?.Asset ?? []).map((asset: any) => [
      asset.sys.id,
      asset,
    ]),
  );
  const resolve = (node: any): any => {
    if (Array.isArray(node)) return node.map(resolve);
    if (!node || typeof node !== 'object') return node;
    if (node.sys?.type === 'Link') return assets.get(node.sys.id) ?? node;
    return Object.fromEntries(
      Object.entries(node).map(([key, value]) => [key, resolve(value)]),
    );
  };
  return resolve(response?.items ?? []);
};

// A field that is not there is left out, not sent as undefined.
const only = (name: string, value: unknown) => (value ? { [name]: value } : {});

const picture = (asset: any, fallback: string) => {
  const url = asset?.fields?.file?.url;
  if (!url) return undefined;
  return {
    src: `https:${url}`,
    alt: asset.fields.description || asset.fields.title || fallback,
  };
};

const richText = (document: unknown) =>
  document
    ? fromContentfulRichText(document, { pictureHosts: PICTURE_HOSTS })
    : undefined;

const entry = ({ sys, fields }: any) => ({
  id: sys.id,
  title: fields.title,
  summary: fields.summary ?? '',
  ...only('logo', picture(fields.companyLogo, words['card.logo'])),
  technologies: fields.technologiesUsed ?? [],
  ...only('link', fields.link),
});

// The tabs of a project's window, in order. Each key names the panel it opens.
const TABS = [
  { key: 'challenge', label: words['modal.challenge'] },
  { key: 'solution', label: words['modal.solution'] },
  { key: 'results', label: words['modal.results'] },
];

const study = (item: any) => ({
  ...entry(item),
  tabs: TABS,
  ...only('challenge', richText(item.fields.challenge)),
  ...only('solution', richText(item.fields.solution)),
  ...only('results', richText(item.fields.results)),
  ...only('repository', item.fields.repository),
});

const workSample = (item: any) => ({
  ...entry(item),
  ...only('description', richText(item.fields.detailedDescription)),
  ...only(
    'primary',
    picture(item.fields.primaryImage, item.fields.title as string),
  ),
  ...only(
    'secondary',
    picture(item.fields.secondaryImage, item.fields.title as string),
  ),
});

const monthAndYear = (date: Date) =>
  `${date.getMonth() + 1}/${date.getFullYear()}`;

const jobList = (response: unknown) => {
  const jobs: any[] = [];
  resolveLinks(response).forEach(({ sys, fields }: any) => {
    jobs.push({ id: sys.id, fields, end: new Date(fields.endDate) });
    // Sorted as each job arrives: a current job has no end date, and this keeps the order the site has always had.
    jobs.sort((a, b) => (a.end > b.end ? -1 : 1));
  });
  return jobs.map(({ id, fields, end }) => ({
    id,
    title: fields.jobTitle ?? '',
    organization: fields.organization ?? '',
    start: monthAndYear(new Date(fields.startDate)),
    ...only('end', Number.isNaN(end.getTime()) ? '' : monthAndYear(end)),
    skills: fields.skillsUtilized ?? [],
    ...only('duties', richText(fields.jobDuties)),
  }));
};

const skillsOfType = (items: any[], type: string): string[] =>
  items.find((item) => item.fields.skillsType === type)?.fields.skills ?? [];

export const mappers = {
  'content.caseStudyCards': (response: unknown) =>
    resolveLinks(response).map(study),
  'content.sideQuestCards': (response: unknown) =>
    resolveLinks(response).map(study),
  'content.workSampleCards': (response: unknown) =>
    resolveLinks(response).map(workSample),
  'content.skillLists': (response: unknown) => {
    const items = resolveLinks(response);
    return {
      technology: skillsOfType(items, 'Technology'),
      soft: skillsOfType(items, 'Soft Skills'),
    };
  },
  'content.jobList': jobList,
  'content.referenceList': (response: unknown) =>
    resolveLinks(response).map(({ sys, fields }: any) => ({
      id: sys.id,
      name: fields.name ?? '',
      title: fields.title ?? '',
      organization: fields.organization ?? '',
      linkedIn: fields.linkedIn ?? '',
    })),
};

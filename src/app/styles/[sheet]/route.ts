// Serves the whole stylesheets as files of their own, written when the site is built.
import SHEETS from '../../inregister/sheets';

export const dynamic = 'force-static';
export const dynamicParams = false;

export const generateStaticParams = () =>
  SHEETS.map(({ file }) => ({ sheet: file }));

export const GET = async (
  _request: Request,
  { params }: { params: Promise<{ sheet: string }> },
) => {
  const { sheet } = await params;
  return new Response(SHEETS.find(({ file }) => file === sheet)!.css, {
    headers: {
      'content-type': 'text/css; charset=utf-8',
      'cache-control': 'public, max-age=31536000, immutable',
    },
  });
};

const nextConfig = {
  // Read again each time a page is drawn (src/app/inregister/sheets.ts), so the host needs them beside the server's code.
  outputFileTracingIncludes: {
    '/**': [
      './node_modules/@inregister/release/web/ir-atoms.css',
      './src/inregister/web/brands.css',
      './src/app/globals.css',
    ],
  },
  // What is left for Next.js to link is the fonts' few rules. In the page itself, they hold up no paint.
  experimental: { inlineCss: true },
  // A file under /assets/files is named by its content, so a browser may keep it for good.
  headers: async () => [
    {
      source: '/assets/files/:file*',
      headers: [
        {
          key: 'cache-control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.ctfassets.net',
      },
    ],
  },
};

module.exports = nextConfig;

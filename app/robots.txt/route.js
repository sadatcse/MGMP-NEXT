import { siteConfig } from '../../src/lib/site-config';

// Hand-written robots.txt (instead of the robots.js metadata API) so we can
// declare Content Signals (https://contentsignals.org): allow search indexing and
// AI answers grounded in this content, but not AI model training.
export function GET() {
  const body = `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Disallow: /webadmin/
Disallow: /dashboard/
Disallow: /signup

Sitemap: ${siteConfig.url}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

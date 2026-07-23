import { posts } from '../data/blog-posts';
import { SITE_URL, getAltUrls } from '../i18n/hreflang';

export async function GET() {
  const pages = [
    '/',
    '/privacy/',
    '/terms/',
    '/cookies/',
    '/support/',
    '/es/',
    '/es/privacidad/',
    '/es/terminos/',
    '/es/cookies/',
    '/es/soporte/',
    '/blog/',
    '/es/blog/',
    ...posts.en.map((post) => `/blog/${post.slug}/`),
    ...posts.es.map((post) => `/es/blog/${post.slug}/`)
  ];

  const today = new Date().toISOString().split('T')[0];

  const urlEntries = pages.map(page => {
    const altUrls = getAltUrls(page, SITE_URL);
    const isHome = page === '/' || page === '/es/';
    const isBlog = page.includes('/blog/');
    const priority = isHome ? '1.0' : (isBlog ? '0.9' : '0.8');

    return `  <url>
    <loc>${altUrls.canonical}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${altUrls.es}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${altUrls.en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${altUrls.xDefault}"/>
  </url>`;
  }).join('\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}

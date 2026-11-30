import { posts } from '../data/blog-posts';
import { SITE_URL, getAltUrls } from '../i18n/hreflang';

export async function GET() {
  const today = new Date().toISOString().split('T')[0];

  const staticPages: { path: string; lastmod: string; priority: string; changefreq: string }[] = [
    { path: '/', lastmod: today, priority: '1.0', changefreq: 'weekly' },
    { path: '/es/', lastmod: today, priority: '1.0', changefreq: 'weekly' },
    { path: '/blog/', lastmod: today, priority: '0.9', changefreq: 'daily' },
    { path: '/es/blog/', lastmod: today, priority: '0.9', changefreq: 'daily' },
    { path: '/support/', lastmod: today, priority: '0.7', changefreq: 'monthly' },
    { path: '/es/soporte/', lastmod: today, priority: '0.7', changefreq: 'monthly' },
    { path: '/privacy/', lastmod: today, priority: '0.3', changefreq: 'yearly' },
    { path: '/es/privacidad/', lastmod: today, priority: '0.3', changefreq: 'yearly' },
    { path: '/terms/', lastmod: today, priority: '0.3', changefreq: 'yearly' },
    { path: '/es/terminos/', lastmod: today, priority: '0.3', changefreq: 'yearly' },
    { path: '/cookies/', lastmod: today, priority: '0.3', changefreq: 'yearly' },
    { path: '/es/cookies/', lastmod: today, priority: '0.3', changefreq: 'yearly' },
  ];

  const blogPages = [
    ...posts.en.map((post) => ({ path: `/blog/${post.slug}/`, lastmod: post.isoDate, priority: '0.8', changefreq: 'monthly' })),
    ...posts.es.map((post) => ({ path: `/es/blog/${post.slug}/`, lastmod: post.isoDate, priority: '0.8', changefreq: 'monthly' })),
  ];

  const allPages = [...staticPages, ...blogPages];

  const urlEntries = allPages.map(({ path, lastmod, priority, changefreq }) => {
    const altUrls = getAltUrls(path, SITE_URL);
    return `  <url>
    <loc>${altUrls.canonical}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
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
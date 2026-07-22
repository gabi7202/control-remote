import { posts } from '../data/blog-posts';

export async function GET(context: { site: URL }) {
  const siteUrl = context.site || 'https://tv-remote-app.com';
  
  const staticPages = [
    '',
    '/privacy/',
    '/terms/',
    '/cookies/',
    '/support/',
    '/es/',
    '/es/privacidad/',
    '/es/terminos/',
    '/es/cookies/',
    '/es/soporte/'
  ];

  const blogPages = [
    '/blog/',
    '/es/blog/',
    ...posts.en.map((post: { slug: string }) => `/blog/${post.slug}/`),
    ...posts.es.map((post: { slug: string }) => `/es/blog/${post.slug}/`)
  ];

  const pages = [...staticPages, ...blogPages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${siteUrl}${page}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === '' || page === '/es/' ? '1.0' : (page.includes('/blog/') ? '0.9' : '0.8')}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}


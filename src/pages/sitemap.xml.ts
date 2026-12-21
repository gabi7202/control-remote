import { posts } from "../data/blog-posts";
import { brandSlugs } from "../data/brand-pages";
import { SITE_URL, getAltUrls } from "../i18n/hreflang";

export async function GET() {
  const staticPaths = [
    "/", "/es/", "/compatibility/", "/es/compatibilidad/", "/blog/", "/es/blog/",
    "/support/", "/es/soporte/", "/privacy/", "/es/privacidad/", "/terms/",
    "/es/terminos/", "/cookies/", "/es/cookies/",
    ...brandSlugs.map((brand) => "/compatibility/" + brand + "/"),
    ...brandSlugs.map((brand) => "/es/compatibilidad/" + brand + "/")
  ];

  const entries: Array<{ path: string; lastmod?: string }> = [
    ...staticPaths.map((path) => ({ path })),
    ...posts.en.map((post) => ({ path: "/blog/" + post.slug + "/", lastmod: post.isoDate })),
    ...posts.es.map((post) => ({ path: "/es/blog/" + post.slug + "/", lastmod: post.isoDate }))
  ];

  const uniqueEntries = Array.from(new Map(entries.map((entry) => [entry.path, entry])).values());
  const urlEntries = uniqueEntries.map(({ path, lastmod }) => {
    const altUrls = getAltUrls(path, SITE_URL);
    return [
      "  <url>",
      "    <loc>" + altUrls.canonical + "</loc>",
      ...(lastmod ? ["    <lastmod>" + lastmod + "</lastmod>"] : []),
      "    <xhtml:link rel=\"alternate\" hreflang=\"es\" href=\"" + altUrls.es + "\"/>",
      "    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"" + altUrls.en + "\"/>",
      "    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"" + altUrls.xDefault + "\"/>",
      "  </url>"
    ].join("\n");
  }).join("\n");

  const sitemap = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" +
    "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:xhtml=\"http://www.w3.org/1999/xhtml\">\n" +
    urlEntries + "\n</urlset>";

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400"
    }
  });
}

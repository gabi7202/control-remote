export const SITE_URL = 'https://tvremotecontrol.vercel.app';

export const slugMapEsToEn: Record<string, string> = {
  'samsung-app-tv': 'samsung-app-tv',
  'screen-mirroring-samsung-tv': 'screen-mirroring-samsung-tv',
  'tv-remote-control-samsung': 'tv-remote-control-samsung',
  'control-remoto-universal-tv': 'tv-remote-control-universal',
  'control-remoto-universal-para-tv-desde-el-celular': 'universal-tv-remote-control',
  'control-universal-para-tv-smart': 'universal-remote-for-smart-tvs',
  'google-home-smart-home': 'google-home-smart-home',
  'que-es-google-tv-remote-app': 'what-is-google-tv-remote-app',
  'chromecast-remote-control-app': 'chromecast-remote-control-app',
  'control-remoto-por-voz': 'voice-remote-control',
  'mejor-app-control-remoto-sin-anuncios': 'best-tv-remote-app-without-ads',
  'control-remoto-fisico-vs-app-movil': 'physical-remote-vs-mobile-app',
};

export const slugMapEnToEs: Record<string, string> = Object.fromEntries(
  Object.entries(slugMapEsToEn).map(([es, en]) => [en, es])
);

export interface AltUrls {
  canonical: string;
  en: string;
  es: string;
  xDefault: string;
}

export function getAltUrls(currentPath: string, domain: string = SITE_URL): AltUrls {
  const cleanDomain = domain.replace(/\/$/, '');
  let path = currentPath || '/';
  if (!path.startsWith('/')) path = '/' + path;

  let esRelative = '/es/';
  let enRelative = '/';

  if (path.includes('/blog/')) {
    if (path.startsWith('/es/blog/')) {
      const slug = path.split('/es/blog/')[1]?.replace(/\/$/, '') || '';
      if (!slug) {
        esRelative = '/es/blog/';
        enRelative = '/blog/';
      } else {
        const enSlug = slugMapEsToEn[slug] || slug;
        esRelative = `/es/blog/${slug}/`;
        enRelative = `/blog/${enSlug}/`;
      }
    } else if (path.startsWith('/blog/')) {
      const slug = path.split('/blog/')[1]?.replace(/\/$/, '') || '';
      if (!slug) {
        enRelative = '/blog/';
        esRelative = '/es/blog/';
      } else {
        const esSlug = slugMapEnToEs[slug] || slug;
        enRelative = `/blog/${slug}/`;
        esRelative = `/es/blog/${esSlug}/`;
      }
    }
  } else if (path.includes('/cookies')) {
    esRelative = '/es/cookies/';
    enRelative = '/cookies/';
  } else if (path.includes('/privacy') || path.includes('/privacidad')) {
    esRelative = '/es/privacidad/';
    enRelative = '/privacy/';
  } else if (path.includes('/terms') || path.includes('/terminos')) {
    esRelative = '/es/terminos/';
    enRelative = '/terms/';
  } else if (path.includes('/support') || path.includes('/soporte')) {
    esRelative = '/es/soporte/';
    enRelative = '/support/';
  } else {
    // Root pages
    if (path === '/es' || path === '/es/') {
      esRelative = '/es/';
      enRelative = '/';
    } else {
      enRelative = '/';
      esRelative = '/es/';
    }
  }

  const isEsPage = path.startsWith('/es') || path.includes('/privacidad') || path.includes('/terminos') || path.includes('/soporte');
  const canonicalRelative = isEsPage ? esRelative : enRelative;

  return {
    canonical: `${cleanDomain}${canonicalRelative}`,
    en: `${cleanDomain}${enRelative}`,
    es: `${cleanDomain}${esRelative}`,
    xDefault: `${cleanDomain}${enRelative}`,
  };
}

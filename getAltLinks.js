const slugMapEsToEn = {
  'control-remoto-universal-tv': 'tv-remote-control-universal',
  'control-remoto-universal-para-tv-desde-el-celular': 'universal-tv-remote-control',
  'control-universal-para-tv-smart': 'universal-remote-for-smart-tvs',
};

const slugMapEnToEs = Object.fromEntries(
  Object.entries(slugMapEsToEn).map(([es, en]) => [en, es])
);

export function getLanguageLinks(currentPath, currentLang) {
  let path = currentPath || '/';
  
  let esPath = '/es/';
  let enPath = '/';

  // If blog post
  if (path.includes('/blog/')) {
    let slug = '';
    if (path.startsWith('/es/blog/')) {
      slug = path.split('/es/blog/')[1].replace('/', '');
      let enSlug = slugMapEsToEn[slug] || slug;
      esPath = `/es/blog/${slug}/`;
      enPath = `/blog/${enSlug}/`;
    } else if (path.startsWith('/blog/')) {
      slug = path.split('/blog/')[1].replace('/', '');
      let esSlug = slugMapEnToEs[slug] || slug;
      enPath = `/blog/${slug}/`;
      esPath = `/es/blog/${esSlug}/`;
    }
  } else if (path.includes('/cookies')) {
    esPath = '/es/cookies';
    enPath = '/cookies';
  } else if (path.includes('/privacy') || path.includes('/privacidad')) {
    esPath = '/es/privacidad';
    enPath = '/privacy';
  } else if (path.includes('/terms') || path.includes('/terminos')) {
    esPath = '/es/terminos';
    enPath = '/terms';
  } else if (path.includes('/support') || path.includes('/soporte')) {
    esPath = '/es/soporte';
    enPath = '/support';
  }

  return { es: esPath, en: enPath };
}

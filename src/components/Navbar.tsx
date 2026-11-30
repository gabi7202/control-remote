import { useState, useRef } from 'react';
import { useTranslations } from '../i18n/utils';

const getNavItems = (lang: string) => {
  const prefix = lang === 'es' ? '/es' : '';
  const isEn = lang === 'en';
  return [
  {
    label: 'Google TV Remote',
    href: `${prefix}/blog`,
    articles: [
      { 
         title: isEn ? 'Transform Your TV Room: Smart Home Guide with Google' : 'Transforma tu sala de TV con Google: Guía de Smart Home', 
         desc: isEn ? 'Learn how to set up your google at home and use the google home app for your TV' : 'Aprende cómo configurar tu google at home y utilizar la google home app para tu TV', 
         href: `${prefix}/blog/${isEn ? 'google-home-smart-home' : 'google-home-smart-home'}/` 
      },
      { 
         title: isEn ? 'What is Google TV and how to use its remote control?' : '¿Qué es Google TV y cómo usar su control remoto?', 
         desc: isEn ? 'Discover what is google tv and how to take advantage of the google tv remote app' : 'Descubre what is google tv y cómo aprovechar la google tv remote app', 
         href: `${prefix}/blog/${isEn ? 'what-is-google-tv-remote-app' : 'que-es-google-tv-remote-app'}/` 
      },
      { 
         title: isEn ? 'The Best Chromecast Remote Control App for Your TV' : 'La mejor Chromecast Remote Control App para tu TV', 
         desc: isEn ? 'The ultimate guide to the chromecast remote and the best app' : 'La guía definitiva sobre el chromecast remote y la mejor app', 
         href: `${prefix}/blog/${isEn ? 'chromecast-remote-control-app' : 'chromecast-remote-control-app'}/` 
      }
    ]
  },
  {
    label: 'Samsung Tv Remote',
    href: `${prefix}/blog`,
    articles: [
      { title: isEn ? 'TV Remote Control Samsung: Guide and Fixes' : 'TV Remote Control Samsung: Guía y Arreglo', desc: isEn ? 'Configuration, troubleshooting and alternatives' : 'Configuración, solución de problemas y alternativas', href: `${prefix}/blog/tv-remote-control-samsung/` },
      { title: isEn ? 'Screen Mirroring Samsung TV: Easy Guide' : 'Screen Mirroring Samsung TV: Guía Fácil', desc: isEn ? 'Project your screen from iPhone or Android' : 'Proyecta tu pantalla desde iPhone o Android', href: `${prefix}/blog/screen-mirroring-samsung-tv/` },
      { title: isEn ? 'Samsung App TV: Download Best Apps' : 'Samsung App TV: Descarga las Mejores Apps', desc: isEn ? 'Learn to install the best apps' : 'Aprende a instalar las mejores apps on Samsung Smart TV', href: `${prefix}/blog/samsung-app-tv/` },
    ]
  },
  {
    label: 'TV Universal Remote',
    href: `${prefix}/blog`,
    articles: [
      { 
         title: isEn ? 'TV Remote Control Universal: The Best Universal Remote' : 'Control Remoto Universal TV: Guía Definitiva', 
         desc: isEn ? 'Find the perfect tv universal remote for your home' : 'Aprende a programar controles universales para tv', 
         href: `${prefix}/blog/${isEn ? 'tv-remote-control-universal' : 'control-remoto-universal-tv'}/` 
      },
      { 
         title: isEn ? 'Universal TV Remote Control App' : 'Control Remoto Universal para TV desde el Celular', 
         desc: isEn ? 'Transform your smartphone into a universal tv remote control' : 'Descubre cómo encender tv con celular fácilmente', 
         href: `${prefix}/blog/${isEn ? 'universal-tv-remote-control' : 'control-remoto-universal-para-tv-desde-el-celular'}/` 
      },
      { 
         title: isEn ? 'Universal Remote for Smart TVs' : 'Control Universal para TV', 
         desc: isEn ? 'Setup guide for your smart devices' : 'Guía de configuración para dispositivos', 
         href: `${prefix}/blog/${isEn ? 'universal-remote-for-smart-tvs' : 'control-universal-para-tv-smart'}/` 
      },
    ]
  }
  ];
};

const slugMapEsToEn: Record<string, string> = {
  'control-remoto-universal-tv': 'tv-remote-control-universal',
  'control-remoto-universal-para-tv-desde-el-celular': 'universal-tv-remote-control',
  'control-universal-para-tv-smart': 'universal-remote-for-smart-tvs',
  'que-es-google-tv-remote-app': 'what-is-google-tv-remote-app',
  'control-remoto-por-voz': 'voice-remote-control',
  'mejor-app-control-remoto-sin-anuncios': 'best-tv-remote-app-without-ads',
  'control-remoto-fisico-vs-app-movil': 'physical-remote-vs-mobile-app',
};

const slugMapEnToEs = Object.fromEntries(
  Object.entries(slugMapEsToEn).map(([es, en]) => [en, es])
);

export function getLanguageLinks(currentPath: string) {
  let path = currentPath || '/';
  
  let esPath = '/es/';
  let enPath = '/';

  if (path.includes('/blog/')) {
    let slug = '';
    if (path.startsWith('/es/blog/')) {
      slug = path.split('/es/blog/')[1]?.replace('/', '') || '';
      let enSlug = slugMapEsToEn[slug] || slug;
      esPath = slug ? `/es/blog/${slug}/` : '/es/blog/';
      enPath = slug ? `/blog/${enSlug}/` : '/blog/';
    } else if (path.startsWith('/blog/')) {
      slug = path.split('/blog/')[1]?.replace('/', '') || '';
      let esSlug = slugMapEnToEs[slug] || slug;
      enPath = slug ? `/blog/${slug}/` : '/blog/';
      esPath = slug ? `/es/blog/${esSlug}/` : '/es/blog/';
    }
  } else if (path.includes('/cookies')) {
    esPath = '/es/cookies/';
    enPath = '/cookies/';
  } else if (path.includes('/privacy') || path.includes('/privacidad')) {
    esPath = '/es/privacidad/';
    enPath = '/privacy/';
  } else if (path.includes('/terms') || path.includes('/terminos')) {
    esPath = '/es/terminos/';
    enPath = '/terms/';
  } else if (path.includes('/support') || path.includes('/soporte')) {
    esPath = '/es/soporte/';
    enPath = '/support/';
  }

  return { es: esPath, en: enPath };
}

interface NavbarProps {
  lang?: 'es' | 'en';
  currentPath?: string;
}

export default function Navbar({ lang = 'es', currentPath = '' }: NavbarProps) {
  const t = useTranslations(lang);
  const navItems = getNavItems(lang);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const altLinks = getLanguageLinks(currentPath);

  const handleMouseEnter = (index: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setHoveredIndex(null);
    }, 150);
  };
  
  return (
    <nav className="bg-surface-container-lowest/95 backdrop-blur-xl shadow-sm border-b border-outline-variant/20 sticky top-0 z-50 w-full transition-all">
      <div className="flex justify-between items-center w-full px-4 md:px-margin-desktop max-w-container-max mx-auto h-20">
        <a href={lang === 'es' ? '/es/' : '/'} className="text-lg md:text-xl font-bold tracking-tight text-on-background hover:text-secondary transition-colors flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary">settings_remote</span>
          <span className="hidden sm:inline">{t('app.name')}</span>
          <span className="sm:hidden">TV Remote</span>
        </a>
        
        <div className="flex items-center gap-4 md:gap-8 ml-auto h-full">
          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-1 font-medium text-xs h-full relative" onMouseLeave={handleMouseLeave}>
            {navItems.map((item, index) => (
              <div 
                key={index} 
                className="h-full flex items-center"
                onMouseEnter={() => handleMouseEnter(index)}
              >
                <button className={`px-3 py-1.5 rounded-full transition-all duration-300 font-medium text-xs ${hoveredIndex === index ? 'text-secondary bg-secondary/10' : 'text-on-surface-variant hover:text-secondary hover:bg-secondary/10'}`} onClick={(e) => e.preventDefault()}>
                  {item.label}
                </button>
              </div>
            ))}

            {/* Mega Menu Dropdown */}
            {hoveredIndex !== null && (
              <div 
                className="absolute top-[70px] left-1/2 -translate-x-1/2 w-[800px] bg-surface-container-lowest border border-outline-variant/30 shadow-2xl rounded-2xl p-6 grid grid-cols-2 gap-x-6 gap-y-2 animate-in fade-in slide-in-from-top-2 duration-200"
                onMouseEnter={() => handleMouseEnter(hoveredIndex)}
              >
                <div className="col-span-2 mb-2 pb-2 border-b border-outline-variant/20 flex justify-between items-center">
                  <h3 className="text-base font-bold text-on-surface flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-[20px]">article</span>
                    {lang === 'es' ? 'Artículos destacados:' : 'Featured Articles:'} {navItems[hoveredIndex].label}
                  </h3>
                  <a href={navItems[hoveredIndex].href} className="text-xs font-bold text-secondary hover:text-primary transition-colors flex items-center gap-1 bg-secondary/10 px-3 py-1.5 rounded-full">
                    {lang === 'es' ? 'Ver todo' : 'View all'}
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </a>
                </div>
                {navItems[hoveredIndex].articles.map((article, aIdx) => (
                  <a key={aIdx} href={article.href} className="group flex items-start gap-4 p-3 rounded-xl hover:bg-surface-container-low transition-colors border border-transparent hover:border-outline-variant/20">
                    <div className="w-12 h-12 shrink-0 rounded-lg bg-secondary-container text-secondary flex items-center justify-center border border-outline-variant/20">
                      <span className="material-symbols-outlined text-[24px]">tv</span>
                    </div>
                    <div className="flex flex-col flex-1">
                      <span className="text-sm font-semibold text-on-surface group-hover:text-secondary transition-colors line-clamp-2 leading-tight">{article.title}</span>
                      <span className="text-xs text-on-surface-variant line-clamp-1 mt-1">{article.desc}</span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden sm:flex items-center gap-2 mr-2">
              <a href={altLinks.es} className={`text-xs font-bold px-2 py-1 rounded ${lang === 'es' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant hover:bg-surface-container-low'}`}>ES</a>
              <a href={altLinks.en} className={`text-xs font-bold px-2 py-1 rounded ${lang === 'en' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant hover:bg-surface-container-low'}`}>EN</a>
            </div>
            
            <button aria-label={lang === 'es' ? 'Buscar' : 'Search'} className="hidden sm:block material-symbols-outlined text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full transition-all">search</button>
            
            <a 
              href="https://play.google.com/store/apps/details?id=com.testitlo.universaltvremote"
              target="_blank"
              rel="noopener noreferrer" 
              className="bg-secondary text-on-secondary px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-label-md text-sm md:text-label-md font-bold active:scale-95 transition-transform hover:shadow-lg flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">android</span>
              <span className="hidden md:inline">{t('app.promo.btn')}</span>
              <span className="md:hidden">App</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button 
              aria-label={isMenuOpen ? (lang === 'es' ? 'Cerrar menú' : 'Close menu') : (lang === 'es' ? 'Abrir menú' : 'Open menu')}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden material-symbols-outlined text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full transition-all"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? 'close' : 'menu'}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Dropdown Menu */}
      {isMenuOpen && (
        <div id="mobile-menu" className="lg:hidden absolute top-20 left-0 w-full bg-surface-container-lowest/95 backdrop-blur-xl border-b border-outline-variant/20 shadow-lg flex flex-col p-4 animate-in slide-in-from-top-2 fade-in duration-200 h-[calc(100vh-80px)] overflow-y-auto">
          <div className="flex flex-col gap-6 font-medium text-sm mb-4">
            {navItems.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-2">
                <span className="text-base font-bold text-on-surface">{item.label}</span>
                <div className="flex flex-col gap-2 pl-4 border-l-2 border-outline-variant/20">
                  {item.articles.slice(0, 3).map((article, aIdx) => (
                    <a key={aIdx} onClick={() => setIsMenuOpen(false)} className="text-sm text-on-surface-variant hover:text-secondary transition-colors line-clamp-1" href={article.href}>
                      {article.title}
                    </a>
                  ))}
                  <a onClick={() => setIsMenuOpen(false)} href={item.href} className="text-xs font-bold text-secondary mt-1 flex items-center gap-1">
                    {lang === 'es' ? 'Ver todos' : 'View all'} <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-outline-variant/20 pt-4 mt-auto mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-on-surface-variant font-medium mr-2">Language:</span>
              <a href={altLinks.es} className={`text-xs font-bold px-3 py-1.5 rounded-full ${lang === 'es' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant hover:bg-surface-container-low'}`}>ES</a>
              <a href={altLinks.en} className={`text-xs font-bold px-3 py-1.5 rounded-full ${lang === 'en' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant hover:bg-surface-container-low'}`}>EN</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

import { useState, useRef } from "react";
import { useTranslations } from "../i18n/utils";
import { getAltUrls } from "../i18n/hreflang";

const getNavItems = (lang: "es" | "en") => {
  const isEs = lang === "es";
  const prefix = isEs ? "/es" : "";
  const compatibility = isEs ? "/es/compatibilidad/" : "/compatibility/";
  const brands = [
    { title: "Samsung", desc: isEs ? "Control remoto Samsung desde el celular" : "Samsung TV remote app for your phone", href: compatibility + "samsung/" },
    { title: "LG", desc: isEs ? "Control remoto LG desde el celular" : "LG TV remote app for your phone", href: compatibility + "lg/" },
    { title: "Roku", desc: isEs ? "Control remoto Roku desde el celular" : "Roku remote app for your phone", href: compatibility + "roku/" },
    { title: "Android TV", desc: isEs ? "Control remoto Android TV desde el celular" : "Android TV remote app for your phone", href: compatibility + "android-tv/" }
  ];
  const guides = [
    { title: isEs ? "Control remoto Samsung: guía y soluciones" : "Samsung TV remote: guide and troubleshooting", desc: isEs ? "Configuración y problemas comunes" : "Setup and common issues", href: prefix + "/blog/tv-remote-control-samsung/" },
    { title: isEs ? "¿Qué es Google TV y cómo usar su control remoto?" : "What is Google TV and how do you use its remote?", desc: isEs ? "Guía de uso y navegación" : "Usage and navigation guide", href: prefix + "/blog/" + (isEs ? "que-es-google-tv-remote-app" : "what-is-google-tv-remote-app") + "/" },
    { title: isEs ? "Control remoto por voz" : "Voice remote control", desc: isEs ? "Consulta cómo funciona el control por voz" : "Learn how voice control works", href: prefix + "/blog/" + (isEs ? "control-remoto-por-voz" : "voice-remote-control") + "/" }
  ];
  return [
    { label: isEs ? "Marcas compatibles" : "Supported brands", href: compatibility, articles: brands },
    { label: isEs ? "Guías y soluciones" : "Guides & solutions", href: prefix + "/blog/", articles: guides }
  ];
};

interface NavbarProps {
  lang?: "es" | "en";
  currentPath?: string;
}

export default function Navbar({ lang = "es", currentPath = "" }: NavbarProps) {
  const t = useTranslations(lang);
  const navItems = getNavItems(lang);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const alternatives = getAltUrls(currentPath);
  const altLinks = { es: alternatives.es, en: alternatives.en };

  const handleMouseEnter = (index: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHoveredIndex(index);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setHoveredIndex(null), 150);
  };

  return <nav className="bg-surface-container-lowest/95 backdrop-blur-xl shadow-sm border-b border-outline-variant/20 sticky top-0 z-50 w-full transition-all">
    <div className="flex justify-between items-center w-full px-4 md:px-margin-desktop max-w-container-max mx-auto h-20">
      <a href={lang === "es" ? "/es/" : "/"} className="text-lg md:text-xl font-bold tracking-tight text-on-background hover:text-secondary transition-colors flex items-center gap-2">
        <span className="material-symbols-outlined text-secondary">settings_remote</span>
        <span className="hidden sm:inline">{t("app.name")}</span>
        <span className="sm:hidden">TV Remote</span>
      </a>
      <div className="flex items-center gap-4 md:gap-8 ml-auto h-full">
        <div className="hidden lg:flex items-center space-x-1 font-medium text-xs h-full relative" onMouseLeave={handleMouseLeave}>
          {navItems.map((item, index) => <div key={index} className="h-full flex items-center" onMouseEnter={() => handleMouseEnter(index)}>
            <a href={item.href} className="px-3 py-2 rounded-full font-medium text-xs text-on-surface-variant transition-all hover:text-secondary hover:bg-secondary/10">{item.label}</a>
          </div>)}
          {hoveredIndex !== null && <div className="absolute top-[70px] left-1/2 -translate-x-1/2 w-[min(800px,90vw)] bg-surface-container-lowest border border-outline-variant/30 shadow-2xl rounded-2xl p-6 grid grid-cols-2 gap-x-6 gap-y-2 animate-in fade-in slide-in-from-top-2 duration-200" onMouseEnter={() => handleMouseEnter(hoveredIndex)}>
            <div className="col-span-2 mb-2 pb-2 border-b border-outline-variant/20 flex justify-between items-center">
              <h3 className="text-base font-bold text-on-surface">{(lang === "es" ? "Explora " : "Explore ") + navItems[hoveredIndex].label}</h3>
              <a href={navItems[hoveredIndex].href} className="text-xs font-bold text-secondary bg-secondary/10 px-3 py-1.5 rounded-full">{lang === "es" ? "Ver todo" : "View all"} →</a>
            </div>
            {navItems[hoveredIndex].articles.map((article, index) => <a key={index} href={article.href} className="rounded-xl p-3 hover:bg-surface-container-low border border-transparent hover:border-outline-variant/20">
              <span className="block text-sm font-semibold text-on-surface">{article.title}</span>
              <span className="mt-1 block text-xs text-on-surface-variant">{article.desc}</span>
            </a>)}
          </div>}
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden sm:flex items-center gap-2 mr-2">
            <a href={altLinks.es} className={"text-xs font-bold px-2 py-1 rounded " + (lang === "es" ? "bg-secondary text-on-secondary" : "text-on-surface-variant hover:bg-surface-container-low")}>ES</a>
            <a href={altLinks.en} className={"text-xs font-bold px-2 py-1 rounded " + (lang === "en" ? "bg-secondary text-on-secondary" : "text-on-surface-variant hover:bg-surface-container-low")}>EN</a>
          </div>
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSewIIk66zRKEY3WBgW1N1QruH_SgwSzThjWfvwOXGCLujj6Tg/viewform" target="_blank" rel="noopener noreferrer" className="bg-secondary text-on-secondary px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-label-md text-sm md:text-label-md font-bold active:scale-95 transition-transform hover:shadow-lg flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">android</span>
            <span className="hidden md:inline">{t("app.promo.btn")}</span>
            <span className="md:hidden">{lang === "es" ? "Enlace" : "Link"}</span>
          </a>
          <button aria-label={isMenuOpen ? (lang === "es" ? "Cerrar menú" : "Close menu") : (lang === "es" ? "Abrir menú" : "Open menu")} aria-expanded={isMenuOpen} aria-controls="mobile-menu" className="lg:hidden material-symbols-outlined text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full transition-all" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? "close" : "menu"}</button>
        </div>
      </div>
    </div>
    {isMenuOpen && <div id="mobile-menu" className="lg:hidden absolute top-20 left-0 w-full bg-surface-container-lowest/95 backdrop-blur-xl border-b border-outline-variant/20 shadow-lg flex flex-col p-4 animate-in slide-in-from-top-2 fade-in duration-200 h-[calc(100vh-80px)] overflow-y-auto">
      <div className="flex flex-col gap-6 font-medium text-sm mb-4">
        {navItems.map((item, index) => <div key={index} className="flex flex-col gap-2">
          <a href={item.href} onClick={() => setIsMenuOpen(false)} className="text-base font-bold text-on-surface">{item.label}</a>
          <div className="flex flex-col gap-3 pl-4 border-l-2 border-outline-variant/20">
            {item.articles.map((article, articleIndex) => <a key={articleIndex} onClick={() => setIsMenuOpen(false)} className="text-sm text-on-surface-variant hover:text-secondary" href={article.href}>{article.title}</a>)}
          </div>
        </div>)}
      </div>
      <div className="flex items-center gap-3 border-t border-outline-variant/20 pt-4 mt-auto">
        <span className="text-xs text-on-surface-variant font-medium">Language:</span>
        <a href={altLinks.es} className={"text-xs font-bold px-3 py-1.5 rounded-full " + (lang === "es" ? "bg-secondary text-on-secondary" : "text-on-surface-variant hover:bg-surface-container-low")}>ES</a>
        <a href={altLinks.en} className={"text-xs font-bold px-3 py-1.5 rounded-full " + (lang === "en" ? "bg-secondary text-on-secondary" : "text-on-surface-variant hover:bg-surface-container-low")}>EN</a>
      </div>
    </div>}
  </nav>;
}

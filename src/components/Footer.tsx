import { useTranslations } from "../i18n/utils";

export default function Footer({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = useTranslations(lang);
  const isEs = lang === "es";
  const compatibility = isEs ? "/es/compatibilidad/" : "/compatibility/";
  const blog = isEs ? "/es/blog/" : "/blog/";

  return <footer className="bg-inverse-surface py-stack-lg px-margin-desktop w-full text-surface-bright">
    <div className="max-w-container-max mx-auto grid grid-cols-1 gap-10 md:grid-cols-3">
      <div>
        <div className="font-headline-md text-headline-md mb-5">{t("app.name")}</div>
        <p className="font-label-md text-label-md text-surface-variant opacity-80 mb-6">
          {isEs ? "Una aplicación para controlar televisores y dispositivos compatibles Samsung, LG, Roku y Android TV." : "One app to control compatible Samsung, LG, Roku and Android TV sets and devices."}
        </p>
        <a href="https://docs.google.com/forms/d/e/1FAIpQLSewIIk66zRKEY3WBgW1N1QruH_SgwSzThjWfvwOXGCLujj6Tg/viewform" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-fixed px-4 py-2 rounded-lg font-bold hover:bg-secondary/30 transition-colors text-sm">
          <span className="material-symbols-outlined text-[18px]">android</span>{t("app.promo.btn")}
        </a>
      </div>
      <div className="grid grid-cols-2 gap-8 md:col-span-2">
        <div>
          <h2 className="text-secondary-fixed-dim font-bold mb-5 font-label-md">{isEs ? "Compatibilidad" : "Compatibility"}</h2>
          <ul className="space-y-3 font-label-md text-label-md">
            <li><a className="text-surface-variant hover:text-white" href={compatibility}>{isEs ? "Todas las marcas" : "All brands"}</a></li>
            <li><a className="text-surface-variant hover:text-white" href={compatibility + "samsung/"}>Samsung</a></li>
            <li><a className="text-surface-variant hover:text-white" href={compatibility + "lg/"}>LG</a></li>
            <li><a className="text-surface-variant hover:text-white" href={compatibility + "roku/"}>Roku</a></li>
            <li><a className="text-surface-variant hover:text-white" href={compatibility + "android-tv/"}>Android TV</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-secondary-fixed-dim font-bold mb-5 font-label-md">{isEs ? "Recursos" : "Resources"}</h2>
          <ul className="space-y-3 font-label-md text-label-md">
            <li><a className="text-surface-variant hover:text-white" href={blog}>{isEs ? "Guías y tutoriales" : "Guides and tutorials"}</a></li>
            <li><a className="text-surface-variant hover:text-white" href={isEs ? "/es/soporte/" : "/support/"}>{t("footer.support")}</a></li>
            <li><a className="text-surface-variant hover:text-white" href="/sitemap.xml">{t("footer.sitemap")}</a></li>
            <li><a className="text-surface-variant hover:text-white" href={isEs ? "/es/privacidad/" : "/privacy/"}>{t("footer.privacy")}</a></li>
            <li><a className="text-surface-variant hover:text-white" href={isEs ? "/es/terminos/" : "/terms/"}>{t("footer.terms")}</a></li>
            <li><a className="text-surface-variant hover:text-white" href={isEs ? "/es/cookies/" : "/cookies/"}>{t("footer.cookies")}</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="max-w-container-max mx-auto mt-12 pt-6 border-t border-surface-variant/10 text-center">
      <p className="font-label-md text-label-md text-surface-variant opacity-60">{t("footer.copy")}</p>
    </div>
  </footer>;
}

import { useTranslations } from "../i18n/utils";
import { posts } from "../data/blog-posts";

export default function BlogIndex({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = useTranslations(lang);
  const isEs = lang === "es";
  const currentPosts = posts[lang] || posts.en;
  const compatibility = isEs ? "/es/compatibilidad/" : "/compatibility/";

  return <section className="py-20 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest min-h-screen">
    <div className="max-w-container-max mx-auto pt-24">
      <header className="text-center mb-10">
        <h1 className="font-headline-lg text-headline-lg text-on-background mb-6">{t("blog.title")}</h1>
        <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">{t("blog.description")}</p>
      </header>
      <div className="mx-auto mb-12 max-w-4xl rounded-2xl border border-blue-100 bg-blue-50 p-6 text-center">
        <h2 className="text-xl font-bold text-slate-950">{isEs ? "¿Buscas ayuda para una marca específica?" : "Looking for help with a specific brand?"}</h2>
        <p className="mt-2 text-slate-600">{isEs ? "Consulta las páginas de compatibilidad para Samsung, LG, Roku y Android TV." : "Explore the compatibility pages for Samsung, LG, Roku and Android TV."}</p>
        <a href={compatibility} className="mt-4 inline-flex font-bold text-blue-800 hover:underline">{isEs ? "Ver compatibilidad por marca" : "Browse compatibility by brand"} →</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentPosts.map((post) => <a key={post.slug} href={isEs ? "/es/blog/" + post.slug + "/" : "/blog/" + post.slug + "/"} className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-outline-variant/30 h-full">
          <div className="aspect-[16/9] overflow-hidden"><img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" width="400" height="225" loading="lazy" decoding="async" /></div>
          <div className="p-8 flex flex-col flex-grow">
            <div className="text-sm text-secondary-fixed-dim mb-3 font-semibold">{post.date}</div>
            <h2 className="font-headline-sm text-headline-sm text-on-background mb-4 group-hover:text-secondary transition-colors line-clamp-2">{post.title}</h2>
            <p className="text-on-surface-variant mb-8 flex-grow line-clamp-3">{post.description}</p>
            <div className="flex items-center text-secondary font-bold group-hover:translate-x-2 transition-transform mt-auto">{t("blog.readMore")} <span className="material-symbols-outlined ml-2">arrow_forward</span></div>
          </div>
        </a>)}
      </div>
    </div>
  </section>;
}

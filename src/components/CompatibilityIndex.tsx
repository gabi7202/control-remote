import { brandSlugs, getBrandContent, type SiteLanguage } from "../data/brand-pages";

export default function CompatibilityIndex({ lang = "es" }: { lang?: SiteLanguage }) {
  const isEs = lang === "es";
  const brands = brandSlugs.map((slug) => ({ slug, ...getBrandContent(slug, lang) }));
  const base = isEs ? "/es/compatibilidad/" : "/compatibility/";

  return <section className="px-5 py-16 md:px-10">
    <div className="mx-auto max-w-6xl">
      <header className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-700">{isEs ? "Plataformas compatibles" : "Supported platforms"}</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-950">{isEs ? "Encuentra el control remoto para tu televisor" : "Find the right remote for your TV"}</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">{isEs ? "Selecciona la marca o plataforma de tu equipo para consultar información de compatibilidad, cómo comenzar y respuestas a preguntas frecuentes." : "Choose your TV brand or platform to explore compatibility information, getting-started steps and answers to common questions."}</p>
      </header>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {brands.map((brand) => <a key={brand.slug} href={base + brand.slug + "/"} className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-lg font-extrabold text-blue-800">{brand.name === "Android TV" ? "AT" : brand.name.slice(0, 2).toUpperCase()}</div>
          <h2 className="mt-5 text-2xl font-bold text-slate-950">{brand.name}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{brand.lead}</p>
          <span className="mt-6 inline-flex font-bold text-blue-700 group-hover:underline">{isEs ? "Ver guía" : "View guide"} →</span>
        </a>)}
      </div>
      <div className="mt-14 rounded-3xl bg-slate-50 p-8 md:p-10">
        <h2 className="text-2xl font-bold text-slate-950">{isEs ? "Una sola aplicación para varias marcas" : "One app for multiple TV brands"}</h2>
        <p className="mt-4 max-w-4xl leading-8 text-slate-600">{isEs ? "TV Remote Control Universal reúne opciones de control para equipos compatibles Samsung, LG, Roku y Android TV. Selecciona tu plataforma en la aplicación y sigue el proceso que corresponda a tu modelo." : "TV Remote Control Universal brings remote-control options for compatible Samsung, LG, Roku and Android TV devices into one app. Select your platform in the app and follow the process for your model."}</p>
        <a href="https://docs.google.com/forms/d/e/1FAIpQLSewIIk66zRKEY3WBgW1N1QruH_SgwSzThjWfvwOXGCLujj6Tg/viewform" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-600">{isEs ? "Obtener enlace de descarga" : "Get download link"}</a>
      </div>
    </div>
  </section>;
}

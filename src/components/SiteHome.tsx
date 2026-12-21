import { brandSlugs, getBrandContent, type SiteLanguage } from "../data/brand-pages";

const requestLinkUrl = "https://docs.google.com/forms/d/e/1FAIpQLSewIIk66zRKEY3WBgW1N1QruH_SgwSzThjWfvwOXGCLujj6Tg/viewform";
const guides = {
  es: [
    { title: "Control remoto Samsung: guía y soluciones", href: "/es/blog/tv-remote-control-samsung/" },
    { title: "¿Qué es Google TV y cómo usar su control remoto?", href: "/es/blog/que-es-google-tv-remote-app/" },
    { title: "Control remoto por voz: cómo funciona", href: "/es/blog/control-remoto-por-voz/" }
  ],
  en: [
    { title: "Samsung TV remote: guide and troubleshooting", href: "/blog/tv-remote-control-samsung/" },
    { title: "What is Google TV and how do you use its remote?", href: "/blog/what-is-google-tv-remote-app/" },
    { title: "Voice remote control: how it works", href: "/blog/voice-remote-control/" }
  ]
};

export default function SiteHome({ lang = "es" }: { lang?: SiteLanguage }) {
  const isEs = lang === "es";
  const brandHref = (slug: string) => (isEs ? "/es/compatibilidad/" : "/compatibility/") + slug + "/";
  const brands = brandSlugs.map((slug) => getBrandContent(slug, lang));

  return (
    <div>
      <section className="relative overflow-hidden bg-slate-950 text-white px-5 md:px-10 py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900 opacity-95" />
        <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-200">
              {isEs ? "Una aplicación · Varias marcas de TV" : "One app · Multiple TV brands"}
            </span>
            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
              {isEs ? "Control remoto universal para TV desde tu celular" : "Universal TV remote app for your phone"}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              {isEs
                ? "Controla televisores y dispositivos compatibles Samsung, LG, Roku y Android TV desde una sola aplicación. Encuentra tu marca y solicita el enlace para recibirlo en tu Gmail."
                : "Control compatible Samsung, LG, Roku and Android TV sets and devices from one app. Choose your brand and request the download link by email."}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={requestLinkUrl} target="_blank" rel="noopener noreferrer" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg transition hover:bg-blue-500">{isEs ? "Obtener enlace" : "Get download link"}</a>
              <a href={isEs ? "/es/compatibilidad/" : "/compatibility/"} className="inline-flex items-center justify-center rounded-xl border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white/10">{isEs ? "Ver compatibilidad" : "Explore compatibility"}</a>
            </div>
            <p className="mt-5 text-sm text-slate-400">{isEs ? "Consulta los requisitos de tu modelo antes de conectarlo." : "Check your model requirements before connecting."}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-200">{isEs ? "Encuentra tu plataforma" : "Choose your TV platform"}</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {brands.map((brand, index) => {
                const slug = brandSlugs[index];
                return <a key={slug} href={brandHref(slug)} className="group rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition hover:border-blue-300/60 hover:bg-slate-800">
                  <span className="block text-xl font-bold text-white">{brand.name}</span>
                  <span className="mt-2 block text-sm text-slate-400 group-hover:text-blue-200">{isEs ? "Ver guía y compatibilidad" : "View guide and compatibility"}</span>
                  <span className="mt-3 block text-blue-300" aria-hidden="true">→</span>
                </a>;
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">{isEs ? "Una solución para varias marcas" : "One solution across brands"}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">{isEs ? "Elige tu televisor. Encuentra la ayuda adecuada." : "Choose your TV. Find the right help."}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              {isEs
                ? "Cada marca tiene su propia página con información, instrucciones iniciales y respuestas a dudas frecuentes. Así puedes encontrar una explicación relacionada con tu equipo sin recorrer contenido que no necesitas."
                : "Each brand has its own page with relevant information, getting-started instructions and answers to common questions. Find guidance for your device without sorting through unrelated content."}
            </p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {brands.map((brand, index) => {
              const slug = brandSlugs[index];
              return <a key={slug} href={brandHref(slug)} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
                <h3 className="text-xl font-bold text-slate-900">{brand.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{brand.lead}</p>
                <span className="mt-5 inline-flex font-bold text-blue-700">{isEs ? "Ver compatibilidad" : "Check compatibility"} →</span>
              </a>;
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">{isEs ? "Cómo comenzar" : "Getting started"}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">{isEs ? "Configura tu control desde el teléfono" : "Set up your remote from your phone"}</h2>
            <p className="mt-4 leading-8 text-slate-600">
              {isEs
                ? "Solicita el enlace de descarga, instala la aplicación, selecciona la marca de tu televisor y sigue las instrucciones que aparecen en pantalla. Los pasos y las funciones disponibles pueden depender del modelo."
                : "Request the download link, install the app, select your TV brand and follow the on-screen instructions. Steps and available features may depend on your model."}
            </p>
            <a href={requestLinkUrl} target="_blank" rel="noopener noreferrer" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-600">{isEs ? "Solicitar enlace" : "Request download link"}</a>
          </div>
          <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-xl font-bold text-slate-900">{isEs ? "¿Necesitas resolver un problema?" : "Need help solving an issue?"}</h3>
            <p className="mt-3 leading-7 text-slate-600">
              {isEs
                ? "Consulta las guías para encontrar pasos de conexión, respuestas a problemas comunes y consejos relacionados con el uso del control remoto desde el celular."
                : "Browse the guides for connection steps, answers to common issues and tips for using your phone as a TV remote."}
            </p>
            <a href={isEs ? "/es/blog/" : "/blog/"} className="mt-5 inline-flex font-bold text-blue-700 hover:underline">{isEs ? "Explorar guías y tutoriales" : "Browse guides and tutorials"} →</a>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-700">{isEs ? "Centro de ayuda" : "Help center"}</p>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900">{isEs ? "Guías y artículos para resolver tus dudas" : "Guides and articles to answer your questions"}</h2>
            </div>
            <a href={isEs ? "/es/blog/" : "/blog/"} className="font-bold text-blue-700 hover:underline">{isEs ? "Ver todo el blog" : "View all articles"} →</a>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {guides[lang].map((guide) => <a key={guide.href} href={guide.href} className="rounded-2xl border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-md">
              <span className="text-sm font-semibold text-blue-700">{isEs ? "Guía" : "Guide"}</span>
              <h3 className="mt-3 text-lg font-bold leading-7 text-slate-900">{guide.title}</h3>
              <span className="mt-5 inline-flex text-sm font-bold text-blue-700">{isEs ? "Leer artículo" : "Read article"} →</span>
            </a>)}
          </div>
        </div>
      </section>

      <section className="bg-blue-950 px-5 py-16 text-white md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-extrabold">{isEs ? "Tu teléfono puede ser tu próximo control remoto" : "Your phone can be your next TV remote"}</h2>
            <p className="mt-3 max-w-2xl leading-7 text-blue-100">{isEs ? "Descubre si tu televisor es compatible y sigue la configuración desde la aplicación." : "Check whether your TV is supported and follow the setup in the app."}</p>
          </div>
          <a href={requestLinkUrl} target="_blank" rel="noopener noreferrer" target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-xl bg-white px-7 py-4 font-bold text-blue-950 hover:bg-blue-100">{isEs ? "Obtener enlace de descarga" : "Get download link"}</a>
        </div>
      </section>
    </div>
  );
}

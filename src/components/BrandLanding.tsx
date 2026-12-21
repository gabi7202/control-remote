import { brandSlugs, getBrandContent, type BrandSlug, type SiteLanguage } from "../data/brand-pages";

const requestLinkUrl = "https://docs.google.com/forms/d/e/1FAIpQLSewIIk66zRKEY3WBgW1N1QruH_SgwSzThjWfvwOXGCLujj6Tg/viewform";

export default function BrandLanding({ brand, lang = "es" }: { brand: BrandSlug; lang?: SiteLanguage }) {
  const isEs = lang === "es";
  const page = getBrandContent(brand, lang);
  const compatibilityBase = isEs ? "/es/compatibilidad/" : "/compatibility/";
  const otherBrands = brandSlugs.filter((slug) => slug !== brand);

  return <article className="px-5 py-12 md:px-10 md:py-16">
    <div className="mx-auto max-w-5xl">
      <header className="rounded-3xl bg-slate-950 px-7 py-12 text-white md:px-12 md:py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-200">{isEs ? "Compatibilidad por marca" : "Brand compatibility"}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">{page.h1}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{page.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={requestLinkUrl} target="_blank" rel="noopener noreferrer" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-500">{isEs ? "Obtener enlace" : "Get download link"}</a>
          <a href={compatibilityBase} className="rounded-xl border border-white/30 px-6 py-3 font-bold text-white hover:bg-white/10">{isEs ? "Ver todas las marcas" : "View all brands"}</a>
        </div>
      </header>

      <div className="mx-auto max-w-3xl py-12">
        <h2 className="text-3xl font-extrabold text-slate-950">{page.introHeading}</h2>
        <p className="mt-5 text-lg leading-8 text-slate-600">{page.intro}</p>
        {page.sections.map((section) => <section key={section.heading} className="mt-10">
          <h2 className="text-2xl font-bold text-slate-950">{section.heading}</h2>
          <p className="mt-4 leading-8 text-slate-600">{section.body}</p>
        </section>)}
        <section className="mt-12 rounded-2xl bg-blue-50 p-7">
          <h2 className="text-2xl font-bold text-slate-950">{isEs ? "Prueba TV Remote Control Universal" : "Try TV Remote Control Universal"}</h2>
          <p className="mt-3 leading-7 text-slate-700">{isEs ? "La aplicación también reúne opciones de control para otras marcas y plataformas compatibles. Solicita el enlace de descarga y lo recibirás en tu Gmail después de enviar el formulario." : "The app also brings together remote options for other supported brands and platforms. Request the download link and receive it by email after submitting the form."}</p>
          <a href={requestLinkUrl} target="_blank" rel="noopener noreferrer" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-600">{isEs ? "Solicitar enlace de descarga" : "Request download link"}</a>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-extrabold text-slate-950">{page.faqHeading}</h2>
          <div className="mt-6 space-y-4">
            {page.faqs.map((faq) => <details key={faq.question} className="rounded-xl border border-slate-200 bg-white p-5">
              <summary className="cursor-pointer font-bold text-slate-900">{faq.question}</summary>
              <p className="mt-3 leading-7 text-slate-600">{faq.answer}</p>
            </details>)}
          </div>
        </section>
      </div>

      <section className="border-t border-slate-200 pt-10">
        <h2 className="text-2xl font-extrabold text-slate-950">{isEs ? "Consulta otras marcas compatibles" : "Explore other supported brands"}</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {otherBrands.map((slug) => <a key={slug} href={compatibilityBase + slug + "/"} className="rounded-full border border-slate-300 px-5 py-2 font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700">{getBrandContent(slug, lang).name}</a>)}
          <a href={isEs ? "/es/blog/" : "/blog/"} className="rounded-full border border-slate-300 px-5 py-2 font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700">{isEs ? "Guías y tutoriales" : "Guides and tutorials"}</a>
        </div>
      </section>
    </div>
  </article>;
}

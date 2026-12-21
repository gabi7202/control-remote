import { marked } from "marked";
import AppPromoBanner from "./AppPromoBanner";

export default function BlogPost({ lang = "es", title, date, image, content }: {
  lang?: "es" | "en"; title: string; date: string; image: string; content: string;
}) {
  const isEs = lang === "es";
  const cleanContent = content.replace(/^\s*#\s+/, "## ");
  const htmlContent = marked(cleanContent);
  const compatibility = isEs ? "/es/compatibilidad/" : "/compatibility/";

  return <article className="py-20 px-margin-mobile md:px-margin-desktop bg-white min-h-screen">
    <div className="max-w-3xl mx-auto pt-24">
      <header className="mb-12 text-center">
        <div className="text-secondary-fixed-dim font-bold mb-4">{date}</div>
        <h1 className="font-headline-lg text-headline-lg text-on-background mb-8">{title}</h1>
        <div className="aspect-[21/9] overflow-hidden rounded-2xl shadow-md">
          <img src={image} alt={title} className="w-full h-full object-cover" width="1200" height="514" loading="eager" decoding="async" fetchPriority="high" sizes="(max-width: 768px) 100vw, 768px" />
        </div>
      </header>
      <AppPromoBanner lang={lang} inline={true} />
      <div className="prose prose-lg max-w-none prose-h2:font-headline-md prose-h2:text-headline-md prose-h2:text-on-background prose-h2:mt-12 prose-h2:mb-6 prose-h3:font-headline-md prose-h3:text-[20px] prose-h3:font-bold prose-h3:text-on-background prose-h3:mt-8 prose-h3:mb-4 prose-p:font-body-lg prose-p:text-on-surface-variant prose-li:font-body-lg prose-li:text-on-surface-variant prose-a:text-secondary hover:prose-a:text-secondary-fixed" dangerouslySetInnerHTML={{ __html: htmlContent }} />
      <section className="mt-14 rounded-2xl border border-slate-200 bg-slate-50 p-7 not-prose">
        <h2 className="text-2xl font-extrabold text-slate-950">{isEs ? "Encuentra la información de tu televisor" : "Find information for your TV"}</h2>
        <p className="mt-3 leading-7 text-slate-600">{isEs ? "Consulta la página de tu marca para revisar compatibilidad y conocer cómo empezar con TV Remote Control Universal." : "Visit your brand page to review compatibility and learn how to get started with TV Remote Control Universal."}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {[
            { slug: "samsung", label: "Samsung" },
            { slug: "lg", label: "LG" },
            { slug: "roku", label: "Roku" },
            { slug: "android-tv", label: "Android TV" }
          ].map((brand) => <a key={brand.slug} href={compatibility + brand.slug + "/"} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-blue-800 hover:border-blue-400">{brand.label}</a>)}
        </div>
      </section>
    </div>
  </article>;
}

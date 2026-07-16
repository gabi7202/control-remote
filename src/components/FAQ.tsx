import { useTranslations } from '../i18n/utils';

export default function FAQ({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  
  const faqs = [
    {
      q: t('faq.q1'),
      a: t('faq.a1')
    },
    {
      q: t('faq.q2'),
      a: t('faq.a2')
    },
    {
      q: t('faq.q3'),
      a: t('faq.a3')
    },
    {
      q: t('faq.q4'),
      a: t('faq.a4')
    },
    {
      q: t('faq.q5'),
      a: t('faq.a5')
    },
    {
      q: t('faq.q6'),
      a: t('faq.a6')
    },
    {
      q: t('faq.q7'),
      a: t('faq.a7')
    },
    {
      q: t('faq.q8'),
      a: t('faq.a8')
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <section id="faq" className="py-stack-lg px-margin-mobile md:px-margin-desktop bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline-lg text-headline-lg text-on-background">{t('faq.title')}</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-4">{t('faq.subtitle')}</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="group bg-surface-container-low rounded-xl border border-outline-variant/30 overflow-hidden">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-headline-md text-headline-md text-on-background outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-inset">
                <span className="pr-6">{faq.q}</span>
                <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-secondary">expand_more</span>
              </summary>
              <div className="px-6 pb-6 text-on-surface-variant font-body-md animate-[fadeIn_0.3s_ease-out]">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

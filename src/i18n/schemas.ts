import { ui } from './ui';
import { SITE_URL } from './hreflang';

export function getHowToSchema(lang: 'es' | 'en' = 'es') {
  const t = (key: keyof typeof ui['es']) => ui[lang][key];
  const baseUrl = lang === 'es' ? `${SITE_URL}/es` : SITE_URL;

  return {
    "@type": "HowTo",
    "@id": `${baseUrl}/#howto`,
    "name": t('steps.title'),
    "description": t('steps.subtitle'),
    "totalTime": "PT2M",
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": t('steps.step1.title'),
        "text": t('steps.step1.desc'),
        "url": `${baseUrl}/#guides`
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": t('steps.step2.title'),
        "text": t('steps.step2.desc'),
        "url": `${baseUrl}/#guides`
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": t('steps.step3.title'),
        "text": t('steps.step3.desc'),
        "url": `${baseUrl}/#guides`
      }
    ]
  };
}

export function getFAQSchema(lang: 'es' | 'en' = 'es') {
  const t = (key: keyof typeof ui['es']) => ui[lang][key];
  const baseUrl = lang === 'es' ? `${SITE_URL}/es` : SITE_URL;

  const faqs = [
    { q: t('faq.q1'), a: t('faq.a1') },
    { q: t('faq.q2'), a: t('faq.a2') },
    { q: t('faq.q3'), a: t('faq.a3') },
    { q: t('faq.q4'), a: t('faq.a4') },
    { q: t('faq.q5'), a: t('faq.a5') },
    { q: t('faq.q6'), a: t('faq.a6') },
    { q: t('faq.q7'), a: t('faq.a7') },
    { q: t('faq.q8'), a: t('faq.a8') }
  ];

  return {
    "@type": "FAQPage",
    "@id": `${baseUrl}/#faq`,
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };
}

export function getWebsiteGraphSchema(lang: 'es' | 'en' = 'es') {
  const t = (key: keyof typeof ui['es']) => ui[lang][key];
  const pageUrl = lang === 'es' ? `${SITE_URL}/es/` : `${SITE_URL}/`;
  const pageId = lang === 'es' ? `${SITE_URL}/es` : SITE_URL;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${pageId}/#website`,
        "url": pageUrl,
        "name": "TV Remote Control Universal",
        "description": t('seo.description'),
        "inLanguage": lang
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "TV Remote Control Universal",
        "url": `${SITE_URL}/`,
        "logo": `${SITE_URL}/favicon.svg`
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageId}/#application`,
        "name": "TV Remote Control Universal",
        "url": pageUrl,
        "downloadUrl": "https://play.google.com/store/apps/details?id=com.testitlo.universaltvremote",
        "operatingSystem": "Android, iOS",
        "applicationCategory": "UtilitiesApplication",
        "inLanguage": lang,
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "ratingCount": "1250"
        },
        "description": t('seo.description')
      },
      getHowToSchema(lang),
      getFAQSchema(lang)
    ]
  };
}

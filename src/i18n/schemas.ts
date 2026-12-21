import { ui } from "./ui";
import { SITE_URL } from "./hreflang";

export function getWebsiteGraphSchema(lang: "es" | "en" = "es") {
  const t = (key: keyof typeof ui["es"]) => ui[lang][key];
  const pageUrl = lang === "es" ? SITE_URL + "/es/" : SITE_URL + "/";
  const pageId = lang === "es" ? SITE_URL + "/es" : SITE_URL;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": pageId + "/#website",
        "url": pageUrl,
        "name": "TV Remote Control Universal",
        "description": t("seo.description"),
        "inLanguage": lang
      },
      {
        "@type": "Organization",
        "@id": SITE_URL + "/#organization",
        "name": "TV Remote Control Universal",
        "url": SITE_URL + "/",
        "logo": SITE_URL + "/favicon.svg"
      },
      {
        "@type": "SoftwareApplication",
        "@id": pageId + "/#application",
        "name": "TV Remote Control Universal",
        "url": pageUrl,
        "downloadUrl": "https://play.google.com/store/apps/details?id=com.testitlo.universaltvremote",
        "operatingSystem": "Android",
        "applicationCategory": "UtilitiesApplication",
        "inLanguage": lang,
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": t("seo.description"),
        "featureList": [
          "Remote control for compatible Samsung TVs",
          "Remote control for compatible LG TVs",
          "Remote control for compatible Roku devices",
          "Remote control for compatible Android TV devices"
        ]
      }
    ]
  };
}

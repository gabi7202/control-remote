export const SITE_URL = "https://tvremotecontrol.vercel.app";

export const slugMapEsToEn: Record<string, string> = {
  "samsung-app-tv": "samsung-app-tv",
  "screen-mirroring-samsung-tv": "screen-mirroring-samsung-tv",
  "tv-remote-control-samsung": "tv-remote-control-samsung",
  "control-remoto-universal-tv": "tv-remote-control-universal",
  "control-remoto-universal-para-tv-desde-el-celular": "universal-tv-remote-control",
  "control-universal-para-tv-smart": "universal-remote-for-smart-tvs",
  "google-home-smart-home": "google-home-smart-home",
  "que-es-google-tv-remote-app": "what-is-google-tv-remote-app",
  "chromecast-remote-control-app": "chromecast-remote-control-app",
  "control-remoto-por-voz": "voice-remote-control",
  "mejor-app-control-remoto-sin-anuncios": "best-tv-remote-app-without-ads",
  "control-remoto-fisico-vs-app-movil": "physical-remote-vs-mobile-app"
};

export const slugMapEnToEs: Record<string, string> = Object.fromEntries(
  Object.entries(slugMapEsToEn).map(([es, en]) => [en, es])
);

export interface AltUrls {
  canonical: string;
  en: string;
  es: string;
  xDefault: string;
}

export function getAltUrls(currentPath: string, domain: string = SITE_URL): AltUrls {
  const cleanDomain = domain.replace(/\/$/, "");
  let path = currentPath || "/";
  if (!path.startsWith("/")) path = "/" + path;
  const cleanPath = path.replace(/\/$/, "") || "/";

  let esRelative = "/es/";
  let enRelative = "/";

  if (cleanPath === "/compatibility" || cleanPath === "/es/compatibilidad") {
    enRelative = "/compatibility/";
    esRelative = "/es/compatibilidad/";
  } else if (cleanPath.startsWith("/compatibility/")) {
    const slug = cleanPath.slice("/compatibility/".length);
    enRelative = "/compatibility/" + slug + "/";
    esRelative = "/es/compatibilidad/" + slug + "/";
  } else if (cleanPath.startsWith("/es/compatibilidad/")) {
    const slug = cleanPath.slice("/es/compatibilidad/".length);
    esRelative = "/es/compatibilidad/" + slug + "/";
    enRelative = "/compatibility/" + slug + "/";
  } else if (cleanPath.includes("/blog")) {
    if (cleanPath.startsWith("/es/blog")) {
      const slug = cleanPath.slice("/es/blog".length).replace(/^\//, "");
      if (!slug) {
        esRelative = "/es/blog/";
        enRelative = "/blog/";
      } else {
        const enSlug = slugMapEsToEn[slug] || slug;
        esRelative = "/es/blog/" + slug + "/";
        enRelative = "/blog/" + enSlug + "/";
      }
    } else if (cleanPath.startsWith("/blog")) {
      const slug = cleanPath.slice("/blog".length).replace(/^\//, "");
      if (!slug) {
        enRelative = "/blog/";
        esRelative = "/es/blog/";
      } else {
        const esSlug = slugMapEnToEs[slug] || slug;
        enRelative = "/blog/" + slug + "/";
        esRelative = "/es/blog/" + esSlug + "/";
      }
    }
  } else if (cleanPath.includes("/cookies")) {
    esRelative = "/es/cookies/";
    enRelative = "/cookies/";
  } else if (cleanPath.includes("/privacy") || cleanPath.includes("/privacidad")) {
    esRelative = "/es/privacidad/";
    enRelative = "/privacy/";
  } else if (cleanPath.includes("/terms") || cleanPath.includes("/terminos")) {
    esRelative = "/es/terminos/";
    enRelative = "/terms/";
  } else if (cleanPath.includes("/support") || cleanPath.includes("/soporte")) {
    esRelative = "/es/soporte/";
    enRelative = "/support/";
  } else if (cleanPath === "/es") {
    esRelative = "/es/";
    enRelative = "/";
  }

  const isEsPage =
    cleanPath.startsWith("/es/") ||
    cleanPath === "/es" ||
    cleanPath.includes("/privacidad") ||
    cleanPath.includes("/terminos") ||
    cleanPath.includes("/soporte");

  const canonicalRelative = isEsPage ? esRelative : enRelative;

  return {
    canonical: cleanDomain + canonicalRelative,
    en: cleanDomain + enRelative,
    es: cleanDomain + esRelative,
    xDefault: cleanDomain + enRelative
  };
}

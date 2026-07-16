import { useTranslations } from '../i18n/utils';

export default function SEOCluster({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);

  const keywordsEn = [
    "tv universal remote",
    "tv remote universal",
    "universal tv remote",
    "universal tv remote control",
    "remote control",
    "remote control for tv",
    "tv remote",
    "tv control remote",
    "universal control remote",
    "universal remote controller",
    "remote control of tv",
    "control universal tv remote",
    "universal remote control tv",
    "universal remote for smart tv",
    "universal smart tv remote",
    "tv remote control",
    "universal remote for smart tvs"
  ];

  const keywordsEs = [
    "control remoto universal",
    "controles universales para tv",
    "control universal para tv",
    "control universal tv remote",
    "tv universal remote",
    "universal tv remote control"
  ];

  const keywords = lang === 'es' ? keywordsEs : keywordsEn;

  return (
    <section className="py-12 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-t border-outline-variant/20">
      <div className="max-w-container-max mx-auto">
        <h3 className="font-headline-sm text-headline-sm text-on-surface-variant mb-6 text-center">
          {lang === 'es' ? 'Búsquedas Populares' : 'Popular Searches'}
        </h3>
        <div className="flex flex-wrap justify-center gap-3">
          {keywords.map((keyword, idx) => (
            <a 
              key={idx} 
              href="#" 
              className="px-4 py-2 bg-surface-container-low hover:bg-surface-container rounded-full text-on-surface-variant text-label-md font-label-md transition-colors border border-outline-variant/30 hover:border-secondary/50 hover:text-secondary whitespace-nowrap"
            >
              {keyword}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useTranslations } from '../i18n/utils';

export default function CTABanner({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  
  return (
    <section className="py-20 px-margin-mobile md:px-margin-desktop bg-background">
      <div className="max-w-container-max mx-auto bg-inverse-surface text-white p-12 rounded-[2rem] relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="relative z-10">
          <h2 className="font-display text-display text-surface-bright mb-4">{t('cta.title')}</h2>
          <p className="font-body-lg text-body-lg text-surface-variant/80 max-w-xl">
            {t('cta.subtitle')}
          </p>
        </div>
        <div className="relative z-10">
          <a href={lang === 'es' ? '/es/blog/' : '/blog/'} className="inline-block bg-secondary-fixed text-on-secondary-fixed px-10 py-5 rounded-xl font-headline-md text-headline-md font-bold hover:bg-secondary-fixed-dim transition-all shadow-2xl">
            {t('cta.btn')}
          </a>
        </div>
        {/* Background decorative shapes */}
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary-fixed opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-tertiary-fixed opacity-5 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
}

import { useTranslations } from '../i18n/utils';

export default function Steps({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  
  return (
    <section id="guides" className="py-stack-lg px-margin-mobile md:px-margin-desktop bg-white">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-on-background mb-4">{t('steps.title')}</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">{t('steps.subtitle')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="relative p-8 bg-surface-container-low rounded-2xl border-l-4 border-secondary">
            <div className="text-6xl font-bold text-secondary opacity-20 absolute top-4 right-6 italic">01</div>
            <span className="material-symbols-outlined text-secondary text-5xl mb-6">search</span>
            <h3 className="font-headline-md text-headline-md text-on-background mb-4">{t('steps.step1.title')}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">{t('steps.step1.desc')}</p>
          </div>
          <div className="relative p-8 bg-surface-container-low rounded-2xl border-l-4 border-secondary">
            <div className="text-6xl font-bold text-secondary opacity-20 absolute top-4 right-6 italic">02</div>
            <span className="material-symbols-outlined text-secondary text-5xl mb-6">vpn_key</span>
            <h3 className="font-headline-md text-headline-md text-on-background mb-4">{t('steps.step2.title')}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">{t('steps.step2.desc')}</p>
          </div>
          <div className="relative p-8 bg-surface-container-low rounded-2xl border-l-4 border-secondary">
            <div className="text-6xl font-bold text-secondary opacity-20 absolute top-4 right-6 italic">03</div>
            <span className="material-symbols-outlined text-secondary text-5xl mb-6">settings_remote</span>
            <h3 className="font-headline-md text-headline-md text-on-background mb-4">{t('steps.step3.title')}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">{t('steps.step3.desc')}</p>
          </div>
        </div>
        
        <div className="mt-16 bg-secondary-container/30 border border-secondary/20 rounded-2xl p-8 text-center flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h3 className="font-headline-md text-headline-md text-on-background mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">bolt</span>
              {t('steps.cta.title')}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              {t('steps.cta.desc')}
            </p>
          </div>
          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLSewIIk66zRKEY3WBgW1N1QruH_SgwSzThjWfvwOXGCLujj6Tg/viewform"
            target="_blank"
            rel="noopener noreferrer" 
            className="bg-secondary text-on-secondary px-6 py-3 rounded-xl font-label-md text-label-md font-bold shadow hover:shadow-md transition-all hover:-translate-y-0.5 whitespace-nowrap flex items-center gap-2"
          >
            <span className="material-symbols-outlined">android</span>
            {t('app.promo.btn')}
          </a>
        </div>
      </div>
    </section>
  );
}

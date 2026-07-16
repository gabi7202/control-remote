import { useTranslations } from '../i18n/utils';

export default function AppPromoBanner({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  
  return (
    <div className="bg-secondary text-on-secondary w-full sticky bottom-0 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-lg p-1.5 shrink-0 hidden sm:block">
            <span className="material-symbols-outlined text-secondary text-3xl block">settings_remote</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm bg-white/20 px-2 py-0.5 rounded-full uppercase tracking-wider text-[10px]">{t('app.promo.badge')}</span>
              <h3 className="font-bold text-base md:text-lg">{t('app.name')}</h3>
            </div>
            <p className="text-sm opacity-90 hidden md:block">{t('app.promo.desc')}</p>
          </div>
        </div>
        <a 
          href="https://play.google.com/store/apps/details?id=com.testitlo.universaltvremote" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-white text-secondary font-bold px-6 py-2.5 rounded-full text-sm md:text-base hover:bg-surface-container-lowest transition-colors flex items-center gap-2 w-full sm:w-auto justify-center whitespace-nowrap shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a1.981 1.981 0 01-.482-1.306V3.12c0-.515.174-.99.482-1.306zM14.773 11.02l4.896-2.825c1.472-.85 1.472-2.228 0-3.077l-4.896-2.825-9.336 9.337L14.773 11.02zM14.773 12.98L5.437 22.316l9.336-9.336zM15.753 12l4.896 2.825c1.472.85 1.472 2.228 0 3.077l-4.896 2.825-1.96-1.96L20.65 12z"/></svg>
          {t('app.promo.btn')}
        </a>
      </div>
    </div>
  );
}

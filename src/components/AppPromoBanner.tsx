import { useTranslations } from '../i18n/utils';

export default function AppPromoBanner({ lang = 'es', inline = false }: { lang?: 'es' | 'en', inline?: boolean }) {
  const t = useTranslations(lang);
  
  return (
    <div className={`bg-secondary text-on-secondary w-full ${inline ? 'rounded-2xl mb-8 relative overflow-hidden shadow-lg' : 'sticky bottom-0 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]'}`}>
      <div className={`mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 ${inline ? 'p-6 md:p-8' : 'max-w-container-max px-margin-mobile md:px-margin-desktop py-3'}`}>
        <div className="flex items-center gap-3">
          <div className={`bg-white rounded-lg shrink-0 hidden sm:block ${inline ? 'p-2' : 'p-1.5'}`}>
            <span className={`material-symbols-outlined text-secondary block ${inline ? 'text-4xl' : 'text-3xl'}`}>settings_remote</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`font-bold bg-white/20 px-2 py-0.5 rounded-full uppercase tracking-wider text-[10px] ${inline ? 'md:text-xs' : 'text-sm'}`}>{t('app.promo.badge')}</span>
              <h3 className={`font-bold ${inline ? 'text-lg md:text-xl' : 'text-base md:text-lg'}`}>{t('app.name')}</h3>
            </div>
            <p className={`opacity-90 hidden md:block ${inline ? 'text-base mt-1' : 'text-sm'}`}>{t('app.promo.desc')}</p>
          </div>
        </div>
        <a 
          href="https://docs.google.com/forms/d/e/1FAIpQLSewIIk66zRKEY3WBgW1N1QruH_SgwSzThjWfvwOXGCLujj6Tg/viewform" target="_blank" rel="noopener noreferrer" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-white text-secondary font-bold px-6 py-2.5 rounded-full text-sm md:text-base hover:bg-surface-container-lowest transition-colors flex items-center gap-2 w-full sm:w-auto justify-center whitespace-nowrap shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
        >
          <span className="material-symbols-outlined text-xl" aria-hidden="true">link</span>
          {t('app.promo.btn')}
        </a>
      </div>
    </div>
  );
}

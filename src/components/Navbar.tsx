import { useTranslations } from '../i18n/utils';

export default function Navbar({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  
  return (
    <nav className="bg-surface-container-lowest shadow-sm sticky top-0 z-50 h-20 w-full">
      <div className="flex justify-between items-center w-full px-margin-desktop max-w-container-max mx-auto h-full">
        <a href={lang === 'es' ? '/es/' : '/'} className="font-headline-md text-headline-md font-bold text-on-background hover:text-secondary transition-colors">
          {t('app.name')}
        </a>
        <div className="hidden md:flex items-center space-x-8 font-body-md text-body-md">
          <a className="text-on-surface-variant hover:text-secondary transition-colors" href="#compatibility">{t('nav.compatibility')}</a>
          <a className="text-on-surface-variant hover:text-secondary transition-colors" href="#guides">{t('nav.guides')}</a>
          <a className="text-secondary font-bold border-b-2 border-secondary pb-1" href="#products">{t('nav.products')}</a>
          <a className="text-on-surface-variant hover:text-secondary transition-colors" href="#faq">{t('nav.faq')}</a>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 mr-2">
            <a href="/es/" className={`text-xs font-bold px-2 py-1 rounded ${lang === 'es' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant hover:bg-surface-container-low'}`}>ES</a>
            <a href="/" className={`text-xs font-bold px-2 py-1 rounded ${lang === 'en' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant hover:bg-surface-container-low'}`}>EN</a>
          </div>
          <button className="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full transition-all">search</button>
          <a 
            href="https://play.google.com/store/apps/details?id=com.testitlo.universaltvremote"
            target="_blank"
            rel="noopener noreferrer" 
            className="bg-secondary text-on-secondary px-6 py-2.5 rounded-lg font-label-md text-label-md font-bold active:scale-95 transition-transform hover:shadow-lg flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">android</span>
            {t('app.promo.btn')}
          </a>
        </div>
      </div>
    </nav>
  );
}

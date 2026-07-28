import { useTranslations } from '../i18n/utils';

export default function Footer({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  
  return (
    <footer className="bg-inverse-surface py-stack-lg px-margin-desktop w-full text-surface-bright">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <div>
          <div className="font-headline-md text-headline-md mb-6">{t('app.name')}</div>
          <p className="font-label-md text-label-md text-surface-variant opacity-80 mb-6">
            {t('footer.desc')}
          </p>
          <a 
            href="https://play.google.com/store/apps/details?id=com.testitlo.universaltvremote"
            target="_blank"
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-fixed px-4 py-2 rounded-lg font-bold hover:bg-secondary/30 transition-colors mb-6 text-sm"
          >
            <span className="material-symbols-outlined text-[18px]">android</span>
            {t('app.promo.btn')}
          </a>
          <div className="flex gap-4">
            <a 
              className="w-10 h-10 rounded-full bg-surface-variant/10 flex items-center justify-center hover:bg-secondary-fixed transition-colors hover:text-on-secondary-fixed" 
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent('https://tvremotecontrol.vercel.app' + (lang === 'es' ? '/es/' : '/'))}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={lang === 'es' ? 'Compartir en X (Twitter)' : 'Share on X (Twitter)'}
            >
              <span className="material-symbols-outlined">share</span>
            </a>
            <a 
              className="w-10 h-10 rounded-full bg-surface-variant/10 flex items-center justify-center hover:bg-secondary-fixed transition-colors hover:text-on-secondary-fixed" 
              href={lang === 'es' ? '/es/soporte/' : '/support/'}
              aria-label={lang === 'es' ? 'Contacto de soporte técnico' : 'Technical support contact'}
            >
              <span className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-8 md:col-span-2">
          <div>
            <h4 className="text-secondary-fixed-dim font-bold mb-6 font-label-md text-label-md">{t('footer.resources')}</h4>
            <ul className="space-y-4 font-label-md text-label-md">
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href="#compatibility">{t('footer.compatibility')}</a></li>
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href="#guides">{t('footer.guides')}</a></li>
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href="#codes">{t('footer.codes')}</a></li>
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href="https://play.google.com/store/apps/details?id=com.testitlo.universaltvremote" target="_blank" rel="noopener noreferrer">{t('footer.app')}</a></li>
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href="/sitemap.xml">{t('footer.sitemap')}</a></li>
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href="/rss.xml">{t('footer.rss')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-secondary-fixed-dim font-bold mb-6 font-label-md text-label-md">{t('footer.company')}</h4>
            <ul className="space-y-4 font-label-md text-label-md">
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href={lang === 'es' ? '/es/soporte/' : '/support/'}>{t('footer.support')}</a></li>
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href={lang === 'es' ? '/es/privacidad/' : '/privacy/'}>{t('footer.privacy')}</a></li>
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href={lang === 'es' ? '/es/terminos/' : '/terms/'}>{t('footer.terms')}</a></li>
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href={lang === 'es' ? '/es/cookies/' : '/cookies/'}>{t('footer.cookies')}</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-container-max mx-auto mt-16 pt-8 border-t border-surface-variant/10 text-center">
        <p className="font-label-md text-label-md text-surface-variant opacity-60">
          {t('footer.copy')}
        </p>
      </div>
    </footer>
  );
}

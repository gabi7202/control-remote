import { useState, useEffect } from 'react';
import { useTranslations } from '../i18n/utils';

export default function CookieBanner({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 bg-surface-container-high border-t border-outline-variant/30 shadow-lg">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body-md text-on-surface text-sm md:text-base">
          {t('cookie.message')}{' '}
          <a href={lang === 'es' ? '/es/privacidad/' : '/privacy/'} className="text-secondary font-medium underline hover:text-secondary-fixed transition-colors">
            {t('cookie.privacy')}
          </a>.
        </p>
        <button
          onClick={handleAccept}
          className="whitespace-nowrap bg-primary text-on-primary px-6 py-2 rounded-lg font-label-lg font-bold hover:bg-primary/90 transition-colors shadow-sm"
        >
          {t('cookie.accept')}
        </button>
      </div>
    </div>
  );
}

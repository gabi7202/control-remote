import { useTranslations } from '../i18n/utils';

export default function Hero({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  
  return (
    <section className="relative overflow-hidden pt-20 pb-32 px-margin-mobile md:px-margin-desktop">
      <div className="relative max-w-container-max mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2 text-center md:text-left">
          <span className="inline-block py-1 px-3 mb-6 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md font-bold">
            {t('hero.badge')}
          </span>
          <h1 className="font-display text-display text-on-background mb-6 leading-tight">
            {t('hero.title')}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="https://play.google.com/store/apps/details?id=com.testitlo.universaltvremote"
              target="_blank"
              rel="noopener noreferrer" 
              className="bg-secondary text-on-secondary px-8 py-4 rounded-xl font-headline-md text-headline-md font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a1.981 1.981 0 01-.482-1.306V3.12c0-.515.174-.99.482-1.306zM14.773 11.02l4.896-2.825c1.472-.85 1.472-2.228 0-3.077l-4.896-2.825-9.336 9.337L14.773 11.02zM14.773 12.98L5.437 22.316l9.336-9.336zM15.753 12l4.896 2.825c1.472.85 1.472 2.228 0 3.077l-4.896 2.825-1.96-1.96L20.65 12z"/></svg>
              {t('app.promo.btn')}
            </a>
            <button className="border-2 border-secondary text-secondary px-8 py-4 rounded-xl font-headline-md text-headline-md font-bold hover:bg-secondary-container transition-all">
              {t('hero.btnSecondary')}
            </button>
          </div>
        </div>
        <div className="w-full md:w-1/2 relative">
          <div className="relative z-10 p-4 bg-white/40 backdrop-blur-xl rounded-[2rem] border border-white/50 shadow-2xl">
            <img
              className="w-full h-auto rounded-[1.5rem] object-cover"
              alt="A premium, high-resolution lifestyle photograph of a sleek, modern universal remote control resting on a polished marble coffee table."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBC7A4HB81gZqdlqoTzX1oV2CJlFZahZnAG6zfC-5lt8WtcP3NrvDUAror6o6lMn6ryq73BpoPSDbkosBx3P0yH_p8nemvIx0H9UmKDsMTqj7Xp3yhohZMK5gFKgJ7blWVqLX1kxEXoUlCSk9PMfnuU3vx9eAyecPod_-UL9H8GxtUUxA4mmJ0QqPNxJEFKhtuK8lpUeMtlfWSfv7D8jWRiGBA33kii5NPibpdbiLvAmt2pTfOFWbVg"
              fetchPriority="high"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary-fixed opacity-30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary-fixed opacity-30 rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
}

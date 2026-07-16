import { useTranslations } from '../i18n/utils';

export default function Reviews({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  
  const reviews = [
    {
      name: t('reviews.r1.name'),
      text: t('reviews.r1.text'),
      rating: 5,
      date: "Oct 2025",
    },
    {
      name: t('reviews.r2.name'),
      text: t('reviews.r2.text'),
      rating: 5,
      date: "Nov 2025",
    },
    {
      name: t('reviews.r3.name'),
      text: t('reviews.r3.text'),
      rating: 5,
      date: "Dic 2025",
    }
  ];

  return (
    <section className="py-20 px-margin-mobile md:px-margin-desktop bg-surface-container-low">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-on-background mb-4">
            {t('reviews.title')}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
            {t('reviews.subtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col h-full hover:shadow-md transition-shadow">
              <div className="flex text-[#FF9900] mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant flex-grow mb-6 italic">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-outline-variant/30">
                <div className="font-bold text-on-background flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-secondary-container text-secondary flex items-center justify-center font-bold text-xs">
                    {review.name.charAt(0)}
                  </div>
                  {review.name}
                </div>
                <div className="text-sm text-on-surface-variant/70 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-green-600">verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a 
            href="https://play.google.com/store/apps/details?id=com.testitlo.universaltvremote"
            target="_blank"
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-2 bg-secondary text-on-secondary px-8 py-4 rounded-xl font-headline-md text-headline-md font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <span className="material-symbols-outlined">android</span>
            {t('app.promo.btn')}
          </a>
        </div>
      </div>
    </section>
  );
}

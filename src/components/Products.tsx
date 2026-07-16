import { useTranslations } from '../i18n/utils';

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center gap-1 mb-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className="material-symbols-outlined text-yellow-500 text-sm"
          style={{ fontVariationSettings: `'FILL' ${rating >= star ? 1 : 0}` }}
        >
          {rating >= star ? 'star' : rating > star - 1 ? 'star_half' : 'star'}
        </span>
      ))}
      <span className="text-xs text-outline ml-1">({rating.toFixed(1)})</span>
    </div>
  );
};

export default function Products({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  
  const products = [
    {
      name: t('app.name'),
      rating: 5.0,
      desc: t('app.promo.desc'),
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBC7A4HB81gZqdlqoTzX1oV2CJlFZahZnAG6zfC-5lt8WtcP3NrvDUAror6o6lMn6ryq73BpoPSDbkosBx3P0yH_p8nemvIx0H9UmKDsMTqj7Xp3yhohZMK5gFKgJ7blWVqLX1kxEXoUlCSk9PMfnuU3vx9eAyecPod_-UL9H8GxtUUxA4mmJ0QqPNxJEFKhtuK8lpUeMtlfWSfv7D8jWRiGBA33kii5NPibpdbiLvAmt2pTfOFWbVg",
      isApp: true,
      url: "https://play.google.com/store/apps/details?id=com.testitlo.universaltvremote"
    },
    {
      name: "UltraComm 8-in-1",
      rating: 4.8,
      desc: t('products.p1.desc'),
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTKYxvIRYsXwZdf9V2g3q-4iY0k5LhEYnhxVXP-RjeIabcHvaCIHPZoUYOj-EFU-cclwqacoOk-OquQDcN-3OuM5PX5PLhDIi-skSUlpiwBC5_ym77R94UyQ0eojQapHP372pFLFQqOtNxMdqb3k_KL-IXhSZd9vlUyJM9uaWT6dXd6PNRp3yVQKeLpl3T7i2CEgHF0nN-SNSX35TKVTvq2ZhfS5LS0ye0Jn-ilBzNNtczfNDGq7c_",
      url: "https://www.amazon.com/s?k=universal+tv+remote+control"
    },
    {
      name: "StreamMaster Pro",
      rating: 4.2,
      desc: t('products.p2.desc'),
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlxRsVGjfJTCzTmzwA-ZMsWV5yh7Jb5bRuayNjw6lr3Cc468PtwIt3w51X5YeEbuuDhmh4SGJsou0Efd37otKe4Br_0zyWTLJDSUkqvCx0zWefA3ilmAGQTkeEo69MgrUBHIwMdNPeYaujBRN-FkYXYMgfsDAtBAonAeYJvQmR1ZkR9W6nQo76AnonN_LZF3g6Lt4oWfMgTd3WVlTJMAnlRCUQo1EfBGi6XXekkPzbBljWuunUeieS",
      url: "https://www.amazon.com/s?k=smart+tv+universal+remote"
    },
    {
      name: "Elite Touch Universal",
      rating: 5.0,
      desc: t('products.p3.desc'),
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuADTEk2ob5-hPtBzbPiV_u-iu0mHj4p8dHPyI2lFa9zv7YoJRnWF1pvY8RzThOMsOQlbyXgT1uU9whut8MmsJ3PVFp7DCgpRlIZLor1-avo0qkcl2ZPjqD2L1bbSBnSTdRxnHuMldIPjYJ0dG56MtIUVixU-zmt5IGPj26wfby-UMBwYpEjW9-UFjnGLoqJ7DdXG-B5AYmxH3kPDPnrGIX8lMGUvhu1C2LrRdSypIVDcrJIdSx2GaU4",
      url: "https://www.amazon.com/s?k=premium+universal+tv+remote"
    }
  ];

  return (
    <section id="products" className="py-stack-lg bg-background px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-background mb-4">{t('products.title')}</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">{t('products.subtitle')}</p>
          </div>
          <button className="text-secondary font-bold flex items-center gap-2 group">
            {t('products.viewAll')} <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {products.map((product) => (
            <div key={product.name} className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all border border-outline-variant/30 flex flex-col h-full">
              <div className="bg-surface-container-low rounded-xl mb-4 aspect-square overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  alt={`Product shot of ${product.name}`}
                  src={product.img}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex-grow">
                <StarRating rating={product.rating} />
                <h4 className="font-headline-md text-headline-md text-on-background mb-2 flex items-center gap-2">
                  {product.isApp && <span className="material-symbols-outlined text-secondary text-[20px]">android</span>}
                  {product.name}
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-4">{product.desc}</p>
              </div>
              {product.isApp ? (
                <a 
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-secondary text-white rounded-lg font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined">download</span> {t('app.promo.btn')}
                </a>
              ) : (
                <a 
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#FF9900] text-white rounded-lg font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined">shopping_cart</span> {t('products.viewAmazon')}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

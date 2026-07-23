import { useState } from 'react';
import { useTranslations } from '../i18n/utils';

export default function Brands({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  const [searchTerm, setSearchTerm] = useState('');
  
  const brands = [
    { name: "SAMSUNG", icon: "tv" },
    { name: "LG", icon: "settings_input_antenna" },
    { name: "SONY", icon: "play_circle" },
    { name: "VIZIO", icon: "monitor" },
    { name: "TCL", icon: "smart_display" },
    { name: "HISENSE", icon: "aspect_ratio" },
    { name: "PANASONIC", icon: "screenshot_monitor" },
    { name: "PHILIPS", icon: "desktop_windows" },
    { name: "ROKU", icon: "connected_tv" },
    { name: "TOSHIBA", icon: "tv_options_edit_channels" },
    { name: "SHARP", icon: "reset_tv" },
    { name: "JVC", icon: "cast_for_education" },
  ];

  const filteredBrands = brands.filter(brand => 
    brand.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="compatibility" className="py-20 bg-surface-container-low px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline-lg text-headline-lg text-on-background mb-6">
            {t('brands.title')}
          </h2>
          <div className="max-w-md mx-auto relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
              search
            </span>
            <input
              type="text"
              placeholder={lang === 'es' ? 'Buscar marca de TV...' : 'Search TV brand...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-outline-variant/50 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent font-body-lg text-body-lg"
            />
          </div>
        </div>
        
        {filteredBrands.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {filteredBrands.map((brand) => (
              <div 
                key={brand.name} 
                className="bg-white p-6 rounded-xl flex flex-col items-center justify-center brand-card-hover transition-all duration-300 border border-outline-variant/30 group hover:shadow-md hover:scale-105"
              >
                <span className="material-symbols-outlined text-4xl mb-3 text-on-surface-variant group-hover:text-secondary transition-colors">
                  {brand.icon}
                </span>
                <span className="font-bold text-on-background text-sm">{brand.name}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-on-surface-variant">
            <span className="material-symbols-outlined text-4xl mb-4">search_off</span>
            <p className="font-body-lg">{lang === 'es' ? 'No se encontraron marcas con ese nombre.' : 'No brands found with that name.'}</p>
          </div>
        )}
      </div>
    </section>
  );
}

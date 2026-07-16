import { useTranslations } from '../i18n/utils';
import { motion } from 'motion/react';

export default function Features({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = useTranslations(lang);
  
  const features = [
    {
      title: t('features.f1.title'),
      desc: t('features.f1.desc'),
      icon: 'bolt'
    },
    {
      title: t('features.f2.title'),
      desc: t('features.f2.desc'),
      icon: 'tv'
    },
    {
      title: t('features.f3.title'),
      desc: t('features.f3.desc'),
      icon: 'devices'
    },
    {
      title: t('features.f4.title'),
      desc: t('features.f4.desc'),
      icon: 'touch_app'
    },
    {
      title: t('features.f5.title'),
      desc: t('features.f5.desc'),
      icon: 'apps'
    },
    {
      title: t('features.f6.title'),
      desc: t('features.f6.desc'),
      icon: 'home_iot_device'
    },
    {
      title: t('features.f7.title'),
      desc: t('features.f7.desc'),
      icon: 'mic'
    }
  ];

  return (
    <section className="py-20 px-margin-mobile md:px-margin-desktop bg-white">
      <div className="max-w-container-max mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-headline-lg text-headline-lg text-on-background mb-4">
            {t('features.title')}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
            {t('features.subtitle')}
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-surface-container-lowest transition-colors border border-transparent hover:border-outline-variant/30"
            >
              <div className="relative w-16 h-16 rounded-2xl bg-secondary-container text-secondary flex items-center justify-center mb-6 shadow-sm">
                {feature.icon === 'mic' && (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-2xl bg-secondary border-2 border-secondary"
                  />
                )}
                <span className="material-symbols-outlined text-[32px] relative z-10">{feature.icon}</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background mb-3">
                {feature.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

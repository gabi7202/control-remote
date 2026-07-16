import { useTranslations } from '../i18n/utils';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export default function Breadcrumbs({ items = [], lang = 'es', currentUrl }: { items?: BreadcrumbItem[], lang?: 'es' | 'en', currentUrl?: string }) {
  const t = useTranslations(lang);
  
  const allItems = [
    { name: t('breadcrumbs.home') || 'Inicio', url: lang === 'es' ? '/' : '/en' },
    ...items
  ];

  const domain = 'https://controlremototv.example.com'; // Placeholder domain

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": allItems.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${domain}${item.url}`
    }))
  };

  return (
    <nav aria-label="Breadcrumb" className="py-4 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-b border-surface-variant/10">
      <div className="max-w-container-max mx-auto w-full">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <ol className="flex items-center space-x-2 text-sm text-on-surface-variant flex-wrap gap-y-2">
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1;
            return (
              <li key={item.url} className="flex items-center">
                {index > 0 && <span className="material-symbols-outlined text-[16px] mx-2 opacity-50">chevron_right</span>}
                {isLast ? (
                  <span className="font-semibold text-on-background" aria-current="page">{item.name}</span>
                ) : (
                  <a href={item.url} className="hover:text-secondary transition-colors hover:underline flex items-center">
                    {index === 0 && <span className="material-symbols-outlined text-[18px] mr-1.5">home</span>}
                    {item.name}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

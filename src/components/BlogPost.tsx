import { useTranslations } from '../i18n/utils';
import { marked } from 'marked';
import AppPromoBanner from './AppPromoBanner';

export default function BlogPost({ 
  lang = 'es', 
  title, 
  date, 
  image, 
  content 
}: { 
  lang?: 'es' | 'en';
  title: string;
  date: string;
  image: string;
  content: string;
}) {
  const t = useTranslations(lang);
  // Convert the first H1 to H2 to avoid duplicate H1s for SEO while preserving the text
  const cleanContent = content.replace(/^\s*#\s+/, '## ');
  const htmlContent = marked(cleanContent);

  return (
    <article className="py-20 px-margin-mobile md:px-margin-desktop bg-white min-h-screen">
      <div className="max-w-3xl mx-auto pt-24">
        <header className="mb-12 text-center">
          <div className="text-secondary-fixed-dim font-bold mb-4">{date}</div>
          <h1 className="font-headline-lg text-headline-lg text-on-background mb-8">
            {title}
          </h1>
          <div className="aspect-[21/9] overflow-hidden rounded-2xl shadow-md">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover"
              width="1200"
              height="514"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        </header>

        <AppPromoBanner lang={lang} inline={true} />

        <div 
          className="prose prose-lg max-w-none prose-h2:font-headline-md prose-h2:text-headline-md prose-h2:text-on-background prose-h2:mt-12 prose-h2:mb-6 prose-h3:font-headline-md prose-h3:text-[20px] prose-h3:font-bold prose-h3:text-on-background prose-h3:mt-8 prose-h3:mb-4 prose-p:font-body-lg prose-p:text-on-surface-variant prose-li:font-body-lg prose-li:text-on-surface-variant prose-a:text-secondary hover:prose-a:text-secondary-fixed"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </div>
    </article>
  );
}

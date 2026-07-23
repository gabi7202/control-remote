import rss from '@astrojs/rss';
import { posts } from '../data/blog-posts';
import { SITE_URL } from '../i18n/hreflang';

const parseDate = (dateStr: string) => {
  const months: Record<string, string> = {
    'Enero': 'January', 'Febrero': 'February', 'Marzo': 'March', 'Abril': 'April',
    'Mayo': 'May', 'Junio': 'June', 'Julio': 'July', 'Agosto': 'August',
    'Septiembre': 'September', 'Octubre': 'October', 'Noviembre': 'November', 'Diciembre': 'December'
  };
  let parsedDateStr = dateStr;
  Object.keys(months).forEach(es => {
    parsedDateStr = parsedDateStr.replace(es, months[es]);
  });
  const date = new Date(parsedDateStr);
  return isNaN(date.getTime()) ? new Date() : date;
};

export async function GET(context: { site: URL }) {
  const blogItems = posts.es.map((post) => ({
    title: post.title,
    pubDate: parseDate(post.date),
    description: post.description || post.title,
    link: `/es/blog/${post.slug}/`,
  }));

  const enBlogItems = posts.en.map((post) => ({
    title: post.title,
    pubDate: parseDate(post.date),
    description: post.description || post.title,
    link: `/blog/${post.slug}/`,
  }));

  return rss({
    title: 'TV Remote Control App',
    description: 'Guides, setup instructions, and the best TV remote apps.',
    site: context.site || SITE_URL,
    items: [
      {
        title: 'TV Remote Control App - Home',
        pubDate: new Date(),
        description: 'The ultimate solution to regain full control of your entertainment.',
        link: '/',
      },
      ...blogItems,
      ...enBlogItems
    ],
    customData: `<language>en-us</language>`,
  });
}

import rss from '@astrojs/rss';

export async function GET(context) {
  return rss({
    title: 'TV Remote Control Universal',
    description: 'Guías de configuración, códigos universales y los mejores productos en un solo lugar.',
    site: context.site || 'https://controlremototv.example.com',
    items: [
      {
        title: 'TV Remote Control Universal - Inicio',
        pubDate: new Date(),
        description: 'La solución definitiva para recuperar el control total de tu entretenimiento.',
        link: '/',
      },
      {
        title: 'Política de Privacidad',
        pubDate: new Date(),
        description: 'Conoce cómo protegemos tus datos.',
        link: '/es/privacidad/',
      },
    ],
    customData: `<language>es-es</language>`,
  });
}

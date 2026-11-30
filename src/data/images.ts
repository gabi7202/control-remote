export const ImageRegistry = {
  'samsung-app-tv-hero': 'https://images.unsplash.com/photo-1593784991095-a205069470b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80&fm=webp',
  'screen-mirroring-hero': 'https://images.unsplash.com/photo-1526406915894-7bcd65f60845?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80&fm=webp',
  'samsung-remote-hero': 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80&fm=webp',
  'universal-remote-program-hero': 'https://images.pexels.com/photos/3990542/pexels-photo-3990542.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'best-remotes-hero': 'https://images.pexels.com/photos/12715506/pexels-photo-12715506.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'universal-remote-setup-hero': 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80&fm=webp',
  'google-home-hero': 'https://images.pexels.com/photos/6527058/pexels-photo-6527058.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'google-tv-hero': 'https://images.pexels.com/photos/10078142/pexels-photo-10078142.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'chromecast-hero': 'https://images.pexels.com/photos/7767081/pexels-photo-7767081.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'voice-remote-hero': 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80&fm=webp',
  'no-ads-app-hero': 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'remote-vs-app-hero': '/remote-vs-app-hero.jpg',
} as const;

export type ImageId = keyof typeof ImageRegistry;

export function getImageUrl(id: ImageId): string {
  return ImageRegistry[id];
}

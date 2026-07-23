export const ImageRegistry = {
  'samsung-app-tv-hero': 'https://images.unsplash.com/photo-1593784991095-a205069470b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75&fm=webp',
  'screen-mirroring-hero': 'https://images.unsplash.com/photo-1526406915894-7bcd65f60845?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75&fm=webp',
  'samsung-remote-hero': 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75&fm=webp',
  'universal-remote-program-hero': 'https://images.pexels.com/photos/3990542/pexels-photo-3990542.jpeg?auto=compress&cs=tinysrgb&w=600',
  'best-remotes-hero': 'https://images.pexels.com/photos/12715506/pexels-photo-12715506.jpeg?auto=compress&cs=tinysrgb&w=600',
  'universal-remote-setup-hero': 'https://images.unsplash.com/photo-1558227091-a1288cc5d53a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75&fm=webp',
  'google-home-hero': 'https://images.pexels.com/photos/6527058/pexels-photo-6527058.jpeg?auto=compress&cs=tinysrgb&w=600',
  'google-tv-hero': 'https://images.pexels.com/photos/10078142/pexels-photo-10078142.jpeg?auto=compress&cs=tinysrgb&w=600',
  'chromecast-hero': 'https://images.pexels.com/photos/7767081/pexels-photo-7767081.jpeg?auto=compress&cs=tinysrgb&w=600',
  'voice-remote-hero': 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75&fm=webp',
} as const;

export type ImageId = keyof typeof ImageRegistry;

export function getImageUrl(id: ImageId): string {
  return ImageRegistry[id];
}

import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vicky's Gym Website Demo",
    short_name: "Vicky's Demo",
    description:
      'Private website demo for reviewing branch information, membership content and visit-request flows before owner approval.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0B0A',
    theme_color: '#E84C1E',
    orientation: 'portrait-primary',
    categories: ['fitness', 'health', 'lifestyle'],
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}

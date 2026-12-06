import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vicky's Gym & Fitness Centre",
    short_name: "Vicky's Gym",
    description:
      'Book a free coached gym trial across Vicky’s Gym branches in Dahisar and Malad, Mumbai.',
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

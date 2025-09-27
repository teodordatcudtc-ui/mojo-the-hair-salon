import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MOJO The Hair Salon - București',
    short_name: 'MOJO Salon',
    description: 'Salon premium de coafură, color, tratamente și nails în București. La MOJO pleci de fiecare dată cu magia în păr.',
    start_url: '/',
    display: 'standalone',
    background_color: '#3d422b',
    theme_color: '#eab14c',
    icons: [
      {
        src: '/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        src: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}

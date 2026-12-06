import type { Metadata, Viewport } from 'next';
import {
  Barlow_Condensed,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/AppProviders';
import { AnalyticsConsent } from '@/components/providers/AnalyticsConsent';
import { RouteAnnouncer } from '@/components/providers/RouteAnnouncer';
import { ScrollProgressBar } from '@/components/motion/MotionPrimitives';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { QuickTrialModal } from '@/components/forms/QuickTrialModal';
import { CANONICAL_DOMAIN } from '@/lib/seo';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_DOMAIN),
  title: {
    default: "Vicky's Gym & Fitness Centre — Dahisar East & Malad East, Mumbai",
    template: "%s | Vicky's Gym Mumbai",
  },
  description:
    'Air-conditioned gym floors, certified trainers, functional turf, steam recovery, honest pricing and free coached trials across Dahisar and Malad.',
  applicationName: "Vicky's Gym & Fitness Centre",
  authors: [{ name: "Vicky's Gym & Fitness Centre" }],
  creator: "Vicky's Gym & Fitness Centre",
  publisher: "Vicky's Gym & Fitness Centre",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: 'fitness',
  keywords: [
    "Vicky's Gym",
    'gym Dahisar East',
    'gym Dahisar West',
    'gym Malad East',
    'gym with steam room Mumbai',
    'functional turf gym Dahisar',
    'personal trainer Dahisar',
    'gym free trial Mumbai',
  ],
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-icon.png',
  },
  manifest: '/manifest.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0B0B0A',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      data-theme="dark"
      data-accent="ember"
      suppressHydrationWarning
      className={`${barlowCondensed.variable} ${instrumentSerif.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body>
        <AppProviders>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <ScrollProgressBar />
          <RouteAnnouncer />
          <Header />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <FloatingActions />
          <QuickTrialModal />
          <AnalyticsConsent />
        </AppProviders>
      </body>
    </html>
  );
}

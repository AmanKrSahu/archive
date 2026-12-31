import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource/lora/400.css';
import '@fontsource/lora/500.css';
import '@fontsource/lora/400-italic.css';
import 'katex/dist/katex.min.css';
import './globals.css';
import { THEME_CONFIG, ThemeProvider } from '@/components/layout/ThemeProvider';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { buildSearchDocuments } from '@/lib/search';
import { siteConfig } from '@/lib/utils/env';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.NEXT_PUBLIC_SITE_URL),
  title: {
    default: 'Archive — Learning Notes, Research & Projects',
    template: '%s | Archive',
  },
  description:
    'Sharing what I am learning, building, and exploring across AI, neuroscience, quantum computing, physics, robotics, and space.',
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  openGraph: {
    type: 'website',
    title: 'Archive',
    description:
      'Notes from my learning journey across intelligence, physics, computation, and engineering.',
    siteName: 'Archive',
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_CONFIG.storageKey}');var d=document.documentElement;if(t==='light'){d.classList.remove('dark');d.style.colorScheme='light';}else{d.classList.add('dark');d.style.colorScheme='dark';}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchDocuments = buildSearchDocuments();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="dark antialiased"
    >
      <head>
        <script id="theme-init" dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body id="top" className="flex min-h-dvh flex-col bg-paper font-sans text-ink antialiased">
        <ThemeProvider />
        <Navbar searchDocuments={searchDocuments} />
        <main className="min-w-0 flex-1 overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Manrope, Inter } from 'next/font/google';
import Navbar from '@/components/Shared/Navar';
import Footer from '@/components/Shared/Footer';
import Providers from '@/components/Shared/Providers';
import { Toaster } from '@/components/ui/sonner';

const manrope = Manrope({ subsets: ['latin'], weight: ['600', '700'] });
const inter = Inter({ subsets: ['latin'] });

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'StudioSpace',
    template: '%s | StudioSpace',
  },
  description:
    'Browse, book, and manage creative photography studio spaces.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.className} ${inter.className}`}
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        {/* Navbar - Sob page e fixed thakbe */}
        <Providers>
          <Navbar />

          {/* Sob page er content */}
          <main className="flex-1">{children}</main>

          {/* Footer - Sob page e fixed thakbe */}
          <Footer />

          {/* Global toast notifications */}
          <Toaster position="top-center" richColors />
        </Providers>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ReadingProgress from '@/components/ReadingProgress';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'UniQuiz — Prepárate para la UNAM, IPN y UAM',
    template: '%s | UniQuiz',
  },
  description:
    'Blog educativo con guías, estrategias y recursos para los exámenes de admisión universitaria en México. UNAM, IPN y UAM.',
  keywords: ['UNAM', 'IPN', 'UAM', 'examen de admisión', 'preparación universitaria', 'México'],
  openGraph: {
    siteName: 'UniQuiz',
    locale: 'es_MX',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={jakarta.variable} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-bg text-text-primary antialiased">
        <ReadingProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

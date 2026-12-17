import type { Metadata } from 'next';
import { Atkinson_Hyperlegible, Bitter, Source_Code_Pro } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const display = Bitter({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const body = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-body',
  display: 'swap',
});

const mono = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TutorMatch — Matching de tutores por materia y horario',
  description:
    'Asignación automática de tutores por afinidad académica, horario y preferencias.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-ground font-sans text-ink antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 sm:px-6">
          {children}
        </main>
        <footer className="border-t border-line py-6 text-center text-sm text-muted">
          TutorMatch — Hackathon. Matching automático de tutores.
        </footer>
      </body>
    </html>
  );
}

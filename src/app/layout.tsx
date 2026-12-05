import type { Metadata } from 'next';
import { Space_Grotesk, Instrument_Serif } from 'next/font/google';
import './globals.css';
import StoreProvider from '@/lib/StoreProvider';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mrinal Satyarthi - Software Engineer',
  description:
    'Full-stack engineer building complete systems, from real-time back ends and LLM pipelines that check their own work to fast C++ engines and the cloud infrastructure that keeps them up.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans" suppressHydrationWarning>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}


import type { Metadata } from 'next';
import { Inter, Anton } from 'next/font/google';
import './globals.css';
import LenisProvider from '@/components/LenisProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const anton = Anton({
  weight: '400',
  variable: '--font-anton',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Motorsports Agency | Adrenaline Rush',
  description: 'High-performance creative agency for motorsports.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${anton.variable} antialiased bg-carbon-black text-off-white`}>
        <LenisProvider>
          <Navbar />
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}

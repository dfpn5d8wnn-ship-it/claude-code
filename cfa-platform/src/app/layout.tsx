import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'CFA - Cooperative Freight Alliance',
    template: '%s | CFA',
  },
  description: 'Connect directly with carriers. No brokers, no hidden fees. The future of Australian freight.',
  keywords: ['freight', 'logistics', 'transport', 'Australia', 'carriers', 'shippers', 'trucking'],
  authors: [{ name: 'Cooperative Freight Alliance' }],
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: 'https://cfa.com.au',
    siteName: 'CFA',
    title: 'CFA - Cooperative Freight Alliance',
    description: 'Connect directly with carriers. No brokers, no hidden fees.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CFA - Cooperative Freight Alliance',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CFA - Cooperative Freight Alliance',
    description: 'Connect directly with carriers. No brokers, no hidden fees.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}

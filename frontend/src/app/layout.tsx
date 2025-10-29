// frontend/src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import { Navbar } from '@/components/layout/Navbar'; // Import Navbar

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Murimi-Wholesalers - Kenyan B2B E-commerce',
  description: 'Your trusted partner for wholesale goods in Kenya. Experience seamless B2B e-commerce.',
  keywords: ['wholesale', 'e-commerce', 'Kenya', 'B2B', 'Murimi', 'Nairobi', 'suppliers', 'products'],
  authors: [{ name: 'AI Architect' }],
  openGraph: {
    title: 'Murimi-Wholesalers',
    description: 'Kenyan B2B E-commerce Platform',
    url: 'https://murimi-wholesalers.com', // Replace with actual domain
    siteName: 'Murimi-Wholesalers',
    images: [
      {
        url: 'https://picsum.photos/1200/630', // Placeholder image
        width: 1200,
        height: 630,
        alt: 'Murimi-Wholesalers Logo',
      },
    ],
    locale: 'en_KE', // English, Kenya
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Murimi-Wholesalers',
    description: 'Kenyan B2B E-commerce Platform',
    creator: '@murimi_wholesalers', // Replace with actual Twitter handle
    images: ['https://picsum.photos/1200/675'], // Placeholder image
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow container mx-auto px-4 py-8">
            {children}
          </main>
          {/* A simple footer can be added here */}
          <footer className="bg-dark text-light p-4 text-center mt-8">
            © {new Date().getFullYear()} Murimi-Wholesalers. All rights reserved.
          </footer>
        </div>
      </body>
    </html>
  );
}

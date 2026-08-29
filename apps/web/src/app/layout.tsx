import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/navbar';
import { MobileNav } from '@/components/layout/mobile-nav';
import { Footer } from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'RailPulse — Modern Railway Tracking & Services',
  description: 'Your journey, tracked. Check live train running status, search trains between stations, monitor delays, and check PNR status.',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <MobileNav />
        <Footer />
      </body>
    </html>
  );
}

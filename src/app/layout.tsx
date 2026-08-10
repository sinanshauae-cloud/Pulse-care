import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PulseCare AMC Solutions | IT AMC & Infrastructure Support',
  description:
    'IT Annual Maintenance Contracts, infrastructure support, preventive maintenance, emergency IT support, and SLA-based technical services for businesses.',
  keywords: 'IT AMC, Annual Maintenance Contract, Server AMC, Network AMC, Firewall AMC, SLA support, IT infrastructure maintenance',
  openGraph: {
    title: 'PulseCare AMC Solutions | IT AMC & Infrastructure Support',
    description: 'Comprehensive IT Annual Maintenance Contracts with SLA-guaranteed response times.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[var(--font-inter)]">{children}</body>
    </html>
  );
}

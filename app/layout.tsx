import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://your-domain.example'),
  title: {
    default: 'Monerium Bridge Portal',
    template: '%s | Monerium Bridge Portal',
  },
  description:
    'A simple public landing page for a Monerium-powered integration that orchestrates fiat rails, EVM operations, and future SVM support.',
  applicationName: 'Monerium Bridge Portal',
  keywords: [
    'Monerium',
    'Next.js',
    'Vercel',
    'EVM',
    'SVM',
    'Stablecoins',
    'Web3 payments',
  ],
  openGraph: {
    title: 'Monerium Bridge Portal',
    description:
      'Public-facing SPA for a reusable Monerium integration project with future admin capabilities.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Providers } from './providers';
import { ThemeProvider } from './components/ThemeProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'CryptoDraw Verified',
  description: 'Fair draws, protected creations. On-chain transparency for every prize.',
  openGraph: {
    title: 'CryptoDraw Verified',
    description: 'Fair draws, protected creations. On-chain transparency for every prize.',
    images: ['/og-image.png'],
  },
  other: {
    'fc:frame': 'vNext',
    'fc:frame:image': '/api/frame/image',
    'fc:frame:button:1': 'View Draws',
    'fc:frame:button:2': 'Create Draw',
    'fc:frame:post_url': '/api/frame',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Providers>
            <div className="min-h-screen bg-bg text-text-primary">
              {children}
            </div>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}

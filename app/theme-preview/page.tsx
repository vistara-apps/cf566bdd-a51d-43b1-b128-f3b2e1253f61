'use client';

import { useTheme } from '../components/ThemeProvider';
import { Button } from '../components/Button';
import { DrawCard } from '../components/DrawCard';
import { StatusBadge } from '../components/StatusBadge';
import { NotificationBanner } from '../components/NotificationBanner';
import { Draw } from '@/lib/types';
import { gweiToWei } from '@/lib/utils';

const mockDraw: Draw = {
  drawId: 'preview_draw',
  creatorAddress: '0x1234567890123456789012345678901234567890',
  creatorHandle: 'themepreview',
  prizeName: 'Theme Preview NFT',
  prizeDescription: 'A beautiful digital artwork showcasing the current theme design.',
  imageUrl: '/api/placeholder/400/400',
  entryFeeWei: gweiToWei(1),
  maxEntries: 100,
  startTime: Date.now(),
  endTime: Date.now() + 86400000,
  status: 'active',
  participants: Array.from({ length: 25 }, (_, i) => ({
    participantId: `preview_${i}`,
    drawId: 'preview_draw',
    participantAddress: `0x${i.toString().padStart(40, '0')}`,
    registrationTime: Date.now() - i * 1000,
    entryTxHash: `0x${i.toString().padStart(64, '0')}`
  }))
};

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { key: 'default', name: 'Cyberpunk Gaming' },
    { key: 'celo', name: 'CELO' },
    { key: 'solana', name: 'Solana' },
    { key: 'base', name: 'Base' },
    { key: 'coinbase', name: 'Coinbase' },
  ] as const;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-accent mb-4">Theme Preview</h1>
        <p className="text-secondary">Preview all available themes for CryptoDraw Verified</p>
      </div>

      <div className="cyber-border glass-card p-6">
        <h2 className="text-xl font-bold text-accent mb-4">Theme Selector</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {themes.map(({ key, name }) => (
            <Button
              key={key}
              variant={theme === key ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setTheme(key)}
            >
              {name}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-accent">Components</h3>
          
          <div className="space-y-3">
            <div>
              <p className="text-sm text-secondary mb-2">Buttons</p>
              <div className="flex gap-2">
                <Button size="sm">Primary</Button>
                <Button variant="secondary" size="sm">Secondary</Button>
                <Button variant="disabled" size="sm">Disabled</Button>
              </div>
            </div>

            <div>
              <p className="text-sm text-secondary mb-2">Status Badges</p>
              <div className="flex gap-2">
                <StatusBadge status="live" />
                <StatusBadge status="ended" />
                <StatusBadge status="verified" />
              </div>
            </div>

            <div>
              <p className="text-sm text-secondary mb-2">Notifications</p>
              <div className="space-y-2">
                <NotificationBanner variant="success" message="Success notification" />
                <NotificationBanner variant="error" message="Error notification" />
                <NotificationBanner variant="info" message="Info notification" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-accent">Draw Card</h3>
          <DrawCard draw={mockDraw} />
        </div>
      </div>

      <div className="cyber-border glass-card p-6">
        <h3 className="text-lg font-bold text-accent mb-4">Color Palette</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <div className="w-full h-12 bg-bg cyber-border"></div>
            <p className="text-xs text-secondary">Background</p>
          </div>
          <div className="space-y-2">
            <div className="w-full h-12 bg-surface cyber-border"></div>
            <p className="text-xs text-secondary">Surface</p>
          </div>
          <div className="space-y-2">
            <div className="w-full h-12 bg-accent cyber-border"></div>
            <p className="text-xs text-secondary">Accent</p>
          </div>
          <div className="space-y-2">
            <div className="w-full h-12 bg-primary cyber-border"></div>
            <p className="text-xs text-secondary">Primary</p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Button onClick={() => window.history.back()}>
          Back to App
        </Button>
      </div>
    </div>
  );
}

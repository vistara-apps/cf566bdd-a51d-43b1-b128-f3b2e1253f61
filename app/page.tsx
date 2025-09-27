'use client';

import { useState, useEffect } from 'react';
import { FrameWrapper } from './components/FrameWrapper';
import { DrawList } from './components/DrawList';
import { CreateDrawForm } from './components/CreateDrawForm';
import { Button } from './components/Button';
import { NotificationBanner } from './components/NotificationBanner';
import { Draw, DrawFormData } from '@/lib/types';
import { generateDrawId, gweiToWei } from '@/lib/utils';
import { Plus, Trophy, Shield, Zap } from 'lucide-react';

export default function HomePage() {
  const [currentView, setCurrentView] = useState<'home' | 'draws' | 'create'>('home');
  const [draws, setDraws] = useState<Draw[]>([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    variant: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  // Mock data for demonstration
  useEffect(() => {
    const mockDraws: Draw[] = [
      {
        drawId: 'draw_1',
        creatorAddress: '0x1234567890123456789012345678901234567890',
        creatorHandle: 'cryptoartist',
        prizeName: 'Cyber Punk NFT Collection',
        prizeDescription: 'Exclusive digital art piece from the Cyber Punk series. Hand-crafted pixel art with unique traits.',
        imageUrl: '/api/placeholder/400/400',
        entryFeeWei: gweiToWei(1),
        maxEntries: 100,
        startTime: Date.now() - 3600000, // 1 hour ago
        endTime: Date.now() + 86400000, // 24 hours from now
        status: 'active',
        participants: [
          {
            participantId: 'p1',
            drawId: 'draw_1',
            participantAddress: '0xabcd...',
            registrationTime: Date.now() - 1800000,
            entryTxHash: '0x123...'
          }
        ]
      },
      {
        drawId: 'draw_2',
        creatorAddress: '0x0987654321098765432109876543210987654321',
        creatorHandle: 'neondesigner',
        prizeName: 'Holographic Logo Design',
        prizeDescription: 'Custom holographic logo design for your brand. Includes source files and commercial rights.',
        imageUrl: '/api/placeholder/400/400',
        entryFeeWei: gweiToWei(2),
        maxEntries: 50,
        startTime: Date.now() - 7200000, // 2 hours ago
        endTime: Date.now() - 3600000, // Ended 1 hour ago
        status: 'completed',
        winnerAddress: '0x5555555555555555555555555555555555555555',
        participants: Array.from({ length: 50 }, (_, i) => ({
          participantId: `p${i + 2}`,
          drawId: 'draw_2',
          participantAddress: `0x${i.toString().padStart(40, '0')}`,
          registrationTime: Date.now() - (7200000 - i * 1000),
          entryTxHash: `0x${i.toString().padStart(64, '0')}`
        }))
      }
    ];
    setDraws(mockDraws);
  }, []);

  const handleCreateDraw = async (formData: DrawFormData) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newDraw: Draw = {
        drawId: generateDrawId(),
        creatorAddress: '0x1234567890123456789012345678901234567890', // Mock address
        creatorHandle: 'you',
        prizeName: formData.prizeName,
        prizeDescription: formData.prizeDescription,
        imageUrl: formData.imageFile ? URL.createObjectURL(formData.imageFile) : '/api/placeholder/400/400',
        entryFeeWei: gweiToWei(formData.entryFeeGwei),
        maxEntries: formData.maxEntries,
        startTime: Date.now(),
        endTime: Date.now() + (formData.durationHours * 3600000),
        status: 'active',
        participants: []
      };

      setDraws(prev => [newDraw, ...prev]);
      setCurrentView('draws');
      setNotification({
        variant: 'success',
        message: 'Draw created successfully! Your IP has been registered as an NFT.'
      });
    } catch (error) {
      setNotification({
        variant: 'error',
        message: 'Failed to create draw. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEnterDraw = async (drawId: string) => {
    try {
      // Simulate wallet transaction
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setNotification({
        variant: 'success',
        message: 'Successfully entered the draw! Good luck!'
      });
    } catch (error) {
      setNotification({
        variant: 'error',
        message: 'Failed to enter draw. Please try again.'
      });
    }
  };

  const handleViewDetails = (drawId: string) => {
    setNotification({
      variant: 'info',
      message: `Viewing details for draw ${drawId}`
    });
  };

  const renderHomeView = () => (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="flex justify-center space-x-6 mb-6">
          <div className="flex flex-col items-center">
            <Shield className="w-8 h-8 text-accent mb-2" />
            <span className="text-xs text-secondary">Verified</span>
          </div>
          <div className="flex flex-col items-center">
            <Trophy className="w-8 h-8 text-accent mb-2" />
            <span className="text-xs text-secondary">Fair</span>
          </div>
          <div className="flex flex-col items-center">
            <Zap className="w-8 h-8 text-accent mb-2" />
            <span className="text-xs text-secondary">Fast</span>
          </div>
        </div>
        
        <p className="text-sm text-secondary leading-relaxed">
          Create blockchain-verified draws for your digital creations. 
          Every entry is recorded on-chain, ensuring complete transparency and fairness.
        </p>
      </div>

      <div className="space-y-3">
        <Button
          onClick={() => setCurrentView('draws')}
          className="w-full"
        >
          <Trophy className="w-4 h-4 mr-2" />
          VIEW ACTIVE DRAWS
        </Button>
        
        <Button
          variant="secondary"
          onClick={() => setCurrentView('create')}
          className="w-full"
        >
          <Plus className="w-4 h-4 mr-2" />
          CREATE NEW DRAW
        </Button>
      </div>

      <div className="cyber-border bg-surface bg-opacity-50 p-4 text-center">
        <p className="text-xs text-secondary mb-2">PLATFORM STATS</p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-lg font-bold text-accent">{draws.length}</p>
            <p className="text-xs text-secondary">Total Draws</p>
          </div>
          <div>
            <p className="text-lg font-bold text-accent">
              {draws.reduce((sum, draw) => sum + draw.participants.length, 0)}
            </p>
            <p className="text-xs text-secondary">Participants</p>
          </div>
          <div>
            <p className="text-lg font-bold text-accent">
              {draws.filter(d => d.status === 'completed').length}
            </p>
            <p className="text-xs text-secondary">Completed</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDrawsView = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-accent">ACTIVE DRAWS</h2>
        <Button
          size="sm"
          onClick={() => setCurrentView('create')}
        >
          <Plus className="w-3 h-3 mr-1" />
          CREATE
        </Button>
      </div>
      
      <DrawList
        draws={draws.filter(d => d.status === 'active')}
        loading={loading}
        onEnterDraw={handleEnterDraw}
        onViewDetails={handleViewDetails}
      />

      {draws.filter(d => d.status === 'completed').length > 0 && (
        <>
          <h3 className="text-md font-bold text-secondary mt-8 mb-4">COMPLETED DRAWS</h3>
          <DrawList
            draws={draws.filter(d => d.status === 'completed')}
            onViewDetails={handleViewDetails}
          />
        </>
      )}

      <Button
        variant="secondary"
        onClick={() => setCurrentView('home')}
        className="w-full mt-6"
      >
        BACK TO HOME
      </Button>
    </div>
  );

  const renderCreateView = () => (
    <CreateDrawForm
      onSubmit={handleCreateDraw}
      onCancel={() => setCurrentView('home')}
    />
  );

  return (
    <FrameWrapper>
      {notification && (
        <NotificationBanner
          variant={notification.variant}
          message={notification.message}
          onClose={() => setNotification(null)}
          className="mb-6"
        />
      )}

      {currentView === 'home' && renderHomeView()}
      {currentView === 'draws' && renderDrawsView()}
      {currentView === 'create' && renderCreateView()}
    </FrameWrapper>
  );
}

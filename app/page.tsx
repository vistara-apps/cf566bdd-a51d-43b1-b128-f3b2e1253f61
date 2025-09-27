'use client';

import { useState, useEffect } from 'react';
import { FrameWrapper } from './components/FrameWrapper';
import { DrawList } from './components/DrawList';
import { CreateDrawForm } from './components/CreateDrawForm';
import { Button } from './components/Button';
import { NotificationBanner } from './components/NotificationBanner';
import { Draw, DrawFormData } from '@/lib/types';
import { generateDrawId, gweiToWei } from '@/lib/utils';
import { useWeb3, useDrawEngine, useCryptoDrawNFT } from '@/lib/hooks/useWeb3';
import { Plus, Trophy, Shield, Zap, Wallet } from 'lucide-react';

export default function HomePage() {
  const [currentView, setCurrentView] = useState<'home' | 'draws' | 'create'>('home');
  const [draws, setDraws] = useState<Draw[]>([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    variant: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  // Web3 hooks
  const { address, isConnected, isConnecting, connect, switchToBase } = useWeb3();
  const { createDraw: createDrawContract, getActiveDrawIds, getDraw } = useDrawEngine();
  const { registerIP } = useCryptoDrawNFT();

  // Load draws from blockchain
  useEffect(() => {
    const loadDraws = async () => {
      if (!isConnected) return;

      try {
        const activeDrawIds = await getActiveDrawIds();
        const drawsData: Draw[] = [];

        for (const drawId of activeDrawIds) {
          try {
            const draw = await getDraw(drawId);
            drawsData.push(draw);
          } catch (error) {
            console.error(`Failed to load draw ${drawId}:`, error);
          }
        }

        setDraws(drawsData);
      } catch (error) {
        console.error('Failed to load draws:', error);
        // Fallback to mock data if contracts not deployed
        setDraws([]);
      }
    };

    loadDraws();
  }, [isConnected, getActiveDrawIds, getDraw]);

  const handleCreateDraw = async (formData: DrawFormData) => {
    if (!isConnected) {
      setNotification({
        variant: 'error',
        message: 'Please connect your wallet first.'
      });
      return;
    }

    setLoading(true);
    try {
      // First, register IP as NFT if image is provided
      let nftTokenId: string | undefined;
      if (formData.imageFile) {
        // Upload image to IPFS (mock for now)
        const imageUrl = URL.createObjectURL(formData.imageFile); // In production, upload to IPFS

        // Create metadata URI (mock)
        const metadataURI = `ipfs://mock-metadata-${Date.now()}`;

        // Register IP as NFT
        nftTokenId = await registerIP(
          formData.prizeName,
          formData.prizeDescription,
          imageUrl,
          metadataURI
        );
      }

      // Create the draw
      const entryFeeWei = gweiToWei(formData.entryFeeGwei);
      const drawId = await createDrawContract(
        formData.prizeName,
        formData.prizeDescription,
        entryFeeWei,
        formData.maxEntries,
        formData.durationHours,
        undefined, // NFT contract address (will be set after deployment)
        nftTokenId
      );

      // Reload draws
      const activeDrawIds = await getActiveDrawIds();
      const drawsData: Draw[] = [];
      for (const id of activeDrawIds) {
        try {
          const draw = await getDraw(id);
          drawsData.push(draw);
        } catch (error) {
          console.error(`Failed to load draw ${id}:`, error);
        }
      }
      setDraws(drawsData);

      setCurrentView('draws');
      setNotification({
        variant: 'success',
        message: `Draw created successfully! ${nftTokenId ? 'Your IP has been registered as an NFT.' : ''}`
      });
    } catch (error) {
      console.error('Failed to create draw:', error);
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
            <Shield className="w-8 h-8 text-primary mb-2" />
            <span className="text-caption text-text-secondary">Verified</span>
          </div>
          <div className="flex flex-col items-center">
            <Trophy className="w-8 h-8 text-primary mb-2" />
            <span className="text-caption text-text-secondary">Fair</span>
          </div>
          <div className="flex flex-col items-center">
            <Zap className="w-8 h-8 text-primary mb-2" />
            <span className="text-caption text-text-secondary">Fast</span>
          </div>
        </div>

        <p className="text-body text-text-secondary leading-relaxed">
          Create blockchain-verified draws for your digital creations.
          Every entry is recorded on-chain, ensuring complete transparency and fairness.
        </p>
      </div>

      <div className="space-y-3">
        {!isConnected ? (
          <Button
            onClick={connect}
            disabled={isConnecting}
            className="w-full"
          >
            <Wallet className="w-4 h-4 mr-2" />
            {isConnecting ? 'CONNECTING...' : 'CONNECT WALLET'}
          </Button>
        ) : (
          <>
            <div className="text-center text-caption text-text-secondary">
              Connected: {address.slice(0, 6)}...{address.slice(-4)}
            </div>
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
          </>
        )}
      </div>

      <div className="bg-card border border-border rounded-lg p-4 text-center">
        <p className="text-caption text-text-secondary mb-2 font-semibold">PLATFORM STATS</p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-heading font-bold text-primary">{draws.length}</p>
            <p className="text-caption text-text-secondary">Total Draws</p>
          </div>
          <div>
            <p className="text-heading font-bold text-primary">
              {draws.reduce((sum, draw) => sum + draw.participants.length, 0)}
            </p>
            <p className="text-caption text-text-secondary">Participants</p>
          </div>
          <div>
            <p className="text-heading font-bold text-primary">
              {draws.filter(d => d.status === 'completed').length}
            </p>
            <p className="text-caption text-text-secondary">Completed</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDrawsView = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-heading font-bold text-primary">ACTIVE DRAWS</h2>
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
          <h3 className="text-heading font-bold text-text-primary mt-8 mb-4">COMPLETED DRAWS</h3>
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

'use client';

import { Draw } from '@/lib/types';
import { formatAddress, formatTimeRemaining, formatGwei, isDrawActive } from '@/lib/utils';
import { Clock, Users, Trophy, Shield } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { ImageDisplay } from './ImageDisplay';

interface DrawCardProps {
  draw: Draw;
  variant?: 'active' | 'completed';
  onEnter?: (drawId: string) => void;
  onViewDetails?: (drawId: string) => void;
}

export function DrawCard({ 
  draw, 
  variant = 'active',
  onEnter,
  onViewDetails 
}: DrawCardProps) {
  const isActive = isDrawActive(draw);
  const participantCount = draw.participants.length;
  const spotsRemaining = draw.maxEntries - participantCount;

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-xl transition-all duration-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-heading text-primary">{draw.prizeName}</h3>
            <StatusBadge
              status={isActive ? 'live' : draw.status === 'completed' ? 'ended' : 'verified'}
            />
          </div>
          <p className="text-caption text-text-secondary mb-2">
            by @{draw.creatorHandle}
          </p>
          <p className="text-body text-text-primary line-clamp-2">
            {draw.prizeDescription}
          </p>
        </div>
        <ImageDisplay 
          src={draw.imageUrl} 
          alt={draw.prizeName}
          variant="prize"
          className="w-16 h-16 ml-4"
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-caption">
        <div className="flex items-center gap-1 text-text-secondary">
          <Users className="w-3 h-3" />
          <span>{participantCount}/{draw.maxEntries}</span>
        </div>
        <div className="flex items-center gap-1 text-text-secondary">
          <Trophy className="w-3 h-3" />
          <span>{formatGwei(draw.entryFeeWei)}</span>
        </div>
        <div className="flex items-center gap-1 text-text-secondary">
          <Clock className="w-3 h-3" />
          <span>{formatTimeRemaining(draw.endTime)}</span>
        </div>
        <div className="flex items-center gap-1 text-text-secondary">
          <Shield className="w-3 h-3" />
          <span>Verified</span>
        </div>
      </div>

      {draw.winnerAddress && (
        <div className="mb-4 p-2 bg-success/20 border border-success/30 rounded-md">
          <p className="text-caption text-success font-semibold">
            WINNER: {formatAddress(draw.winnerAddress)}
          </p>
        </div>
      )}

      <div className="flex gap-2">
        {isActive && spotsRemaining > 0 && onEnter && (
          <button
            onClick={() => onEnter(draw.drawId)}
            className="flex-1 bg-primary text-white font-semibold py-2 px-4 rounded-md hover:bg-primary/90 transition-colors"
          >
            ENTER DRAW
          </button>
        )}
        {onViewDetails && (
          <button
            onClick={() => onViewDetails(draw.drawId)}
            className="flex-1 bg-surface border border-border text-text-primary font-semibold py-2 px-4 rounded-md hover:bg-surface/80 transition-colors"
          >
            DETAILS
          </button>
        )}
      </div>
    </div>
  );
}

'use client';

import { Draw } from '@/lib/types';
import { DrawCard } from './DrawCard';
import { Loader2 } from 'lucide-react';

interface DrawListProps {
  draws: Draw[];
  loading?: boolean;
  onEnterDraw?: (drawId: string) => void;
  onViewDetails?: (drawId: string) => void;
}

export function DrawList({ 
  draws, 
  loading = false, 
  onEnterDraw, 
  onViewDetails 
}: DrawListProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  if (draws.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-secondary text-lg mb-4">No draws available</p>
        <p className="text-sm text-secondary">
          Be the first to create a verified draw!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {draws.map((draw) => (
        <DrawCard
          key={draw.drawId}
          draw={draw}
          variant={draw.status === 'active' ? 'active' : 'completed'}
          onEnter={onEnterDraw}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}

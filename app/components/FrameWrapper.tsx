'use client';

import { ReactNode } from 'react';

interface FrameWrapperProps {
  children: ReactNode;
  className?: string;
}

export function FrameWrapper({ children, className = '' }: FrameWrapperProps) {
  return (
    <div className={`max-w-xl mx-auto p-4 min-h-screen bg-bg ${className}`}>
      <div className="cyber-border glass-card p-6 animate-scan">
        <div className="flex items-center justify-center mb-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-glow mb-2">
              CRYPTODRAW VERIFIED
            </h1>
            <p className="text-sm text-secondary uppercase tracking-wide">
              Fair draws • Protected creations • On-chain transparency
            </p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

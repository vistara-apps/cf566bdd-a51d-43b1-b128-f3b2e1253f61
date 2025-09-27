'use client';

import { ReactNode } from 'react';

interface FrameWrapperProps {
  children: ReactNode;
  className?: string;
}

export function FrameWrapper({ children, className = '' }: FrameWrapperProps) {
  return (
    <div className={`max-w-xl mx-auto p-4 min-h-screen bg-bg ${className}`}>
      <div className="bg-card border border-border rounded-lg p-6 shadow-lg">
        <div className="flex items-center justify-center mb-6">
          <div className="text-center">
            <h1 className="text-display text-primary mb-2">
              CRYPTODRAW VERIFIED
            </h1>
            <p className="text-caption text-text-secondary">
              Fair draws • Protected creations • On-chain transparency
            </p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

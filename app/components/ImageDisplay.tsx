'use client';

import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface ImageDisplayProps {
  src: string;
  alt: string;
  variant?: 'nft' | 'prize';
  className?: string;
}

export function ImageDisplay({ 
  src, 
  alt, 
  variant = 'prize', 
  className = '' 
}: ImageDisplayProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  if (imageError || !src) {
    return (
      <div className={`cyber-border bg-surface flex items-center justify-center ${className}`}>
        <ImageIcon className="w-6 h-6 text-secondary" />
      </div>
    );
  }

  return (
    <div className={`cyber-border overflow-hidden relative ${className}`}>
      {imageLoading && (
        <div className="absolute inset-0 bg-surface animate-pulse flex items-center justify-center">
          <ImageIcon className="w-6 h-6 text-secondary" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        onLoad={handleImageLoad}
        onError={handleImageError}
        className={`w-full h-full object-cover ${imageLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}
      />
      {variant === 'nft' && (
        <div className="absolute top-1 right-1 bg-primary text-white text-xs px-1 py-0.5 font-bold">
          NFT
        </div>
      )}
    </div>
  );
}

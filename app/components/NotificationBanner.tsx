'use client';

import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useState } from 'react';

interface NotificationBannerProps {
  variant: 'success' | 'error' | 'info';
  message: string;
  onClose?: () => void;
  className?: string;
}

export function NotificationBanner({ 
  variant, 
  message, 
  onClose,
  className = '' 
}: NotificationBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  if (!isVisible) return null;

  const getVariantClasses = () => {
    switch (variant) {
      case 'success':
        return 'bg-success bg-opacity-20 border-success text-success';
      case 'error':
        return 'bg-error bg-opacity-20 border-error text-error';
      case 'info':
        return 'bg-secondary bg-opacity-20 border-secondary text-secondary';
      default:
        return 'bg-secondary bg-opacity-20 border-secondary text-secondary';
    }
  };

  const getIcon = () => {
    switch (variant) {
      case 'success':
        return <CheckCircle className="w-4 h-4" />;
      case 'error':
        return <AlertCircle className="w-4 h-4" />;
      case 'info':
        return <Info className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  return (
    <div className={`cyber-border p-4 flex items-center gap-3 ${getVariantClasses()} ${className}`}>
      {getIcon()}
      <p className="flex-1 text-sm font-medium">{message}</p>
      {onClose && (
        <button
          onClick={handleClose}
          className="hover:opacity-70 transition-opacity duration-200"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

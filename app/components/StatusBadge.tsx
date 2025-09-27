'use client';

interface StatusBadgeProps {
  status: 'live' | 'ended' | 'verified';
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const getStatusClass = () => {
    switch (status) {
      case 'live':
        return 'status-live';
      case 'ended':
        return 'status-ended';
      case 'verified':
        return 'status-verified';
      default:
        return 'status-verified';
    }
  };

  return (
    <span className={`${getStatusClass()} ${className}`}>
      {status.toUpperCase()}
    </span>
  );
}

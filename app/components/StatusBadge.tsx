'use client';

interface StatusBadgeProps {
  status: 'live' | 'ended' | 'verified';
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const getStatusClass = () => {
    switch (status) {
      case 'live':
        return 'bg-success text-white';
      case 'ended':
        return 'bg-error text-white';
      case 'verified':
        return 'bg-primary text-white';
      default:
        return 'bg-primary text-white';
    }
  };

  return (
    <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-sm ${getStatusClass()} ${className}`}>
      {status.toUpperCase()}
    </span>
  );
}

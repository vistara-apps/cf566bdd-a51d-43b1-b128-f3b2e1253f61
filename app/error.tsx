'use client';

import { useEffect } from 'react';
import { Button } from './components/Button';
import { AlertTriangle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="cyber-border glass-card p-8 text-center max-w-md">
        <AlertTriangle className="w-16 h-16 text-error mx-auto mb-4" />
        <h2 className="text-xl font-bold text-accent mb-4">
          SYSTEM ERROR
        </h2>
        <p className="text-secondary mb-6">
          Something went wrong with the application. Please try again.
        </p>
        <Button onClick={reset}>
          RETRY
        </Button>
      </div>
    </div>
  );
}

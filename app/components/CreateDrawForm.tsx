'use client';

import { useState } from 'react';
import { DrawFormData } from '@/lib/types';
import { Input } from './Input';
import { Button } from './Button';
import { NotificationBanner } from './NotificationBanner';
import { Upload, Loader2 } from 'lucide-react';

interface CreateDrawFormProps {
  onSubmit: (data: DrawFormData) => Promise<void>;
  onCancel: () => void;
}

export function CreateDrawForm({ onSubmit, onCancel }: CreateDrawFormProps) {
  const [formData, setFormData] = useState<DrawFormData>({
    prizeName: '',
    prizeDescription: '',
    entryFeeGwei: 1,
    maxEntries: 100,
    durationHours: 24,
  });
  
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (field: keyof DrawFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setFormData(prev => ({ ...prev, imageFile: file }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await onSubmit({ ...formData, imageFile: imageFile || undefined });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create draw');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-accent mb-2">CREATE NEW DRAW</h2>
        <p className="text-sm text-secondary">Set up your blockchain-verified draw</p>
      </div>

      {error && (
        <NotificationBanner
          variant="error"
          message={error}
          onClose={() => setError(null)}
        />
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Prize Name"
          value={formData.prizeName}
          onChange={(e) => handleInputChange('prizeName', e.target.value)}
          placeholder="Enter prize name"
          required
        />

        <div className="space-y-2">
          <label className="block text-sm font-medium text-accent uppercase tracking-wide">
            Prize Description
          </label>
          <textarea
            className="cyber-border bg-surface text-fg px-4 py-3 w-full h-24 resize-none focus:neon-glow focus:outline-none transition-all duration-200"
            value={formData.prizeDescription}
            onChange={(e) => handleInputChange('prizeDescription', e.target.value)}
            placeholder="Describe your prize..."
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-accent uppercase tracking-wide">
            Prize Image
          </label>
          <div className="cyber-border bg-surface p-4 text-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              id="image-upload"
            />
            <label htmlFor="image-upload" className="cursor-pointer">
              <Upload className="w-8 h-8 text-secondary mx-auto mb-2" />
              <p className="text-sm text-secondary">
                {imageFile ? imageFile.name : 'Click to upload image'}
              </p>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Entry Fee (Gwei)"
            type="number"
            min="1"
            value={formData.entryFeeGwei}
            onChange={(e) => handleInputChange('entryFeeGwei', parseInt(e.target.value))}
            required
          />
          <Input
            label="Max Entries"
            type="number"
            min="1"
            value={formData.maxEntries}
            onChange={(e) => handleInputChange('maxEntries', parseInt(e.target.value))}
            required
          />
        </div>

        <Input
          label="Duration (Hours)"
          type="number"
          min="1"
          max="168"
          value={formData.durationHours}
          onChange={(e) => handleInputChange('durationHours', parseInt(e.target.value))}
          required
        />

        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex-1"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                CREATING...
              </>
            ) : (
              'CREATE DRAW'
            )}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            CANCEL
          </Button>
        </div>
      </form>
    </div>
  );
}

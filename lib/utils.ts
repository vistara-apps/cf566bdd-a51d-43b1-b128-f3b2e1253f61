import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatTimeRemaining(endTime: number): string {
  const now = Date.now();
  const remaining = endTime - now;
  
  if (remaining <= 0) return 'Ended';
  
  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

export function formatGwei(wei: string): string {
  const gwei = BigInt(wei) / 1000000000n;
  return `${gwei} Gwei`;
}

export function gweiToWei(gwei: number): string {
  return (BigInt(gwei) * 1000000000n).toString();
}

export function weiToGwei(wei: string): number {
  return Number(BigInt(wei) / 1000000000n);
}

export function generateDrawId(): string {
  return `draw_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function isDrawActive(draw: { status: string; endTime: number }): boolean {
  return draw.status === 'active' && draw.endTime > Date.now();
}

export function calculateCreatorFee(totalFees: bigint, percentage: number): bigint {
  return (totalFees * BigInt(percentage)) / 100n;
}

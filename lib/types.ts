export interface Draw {
  drawId: string;
  creatorAddress: string;
  creatorHandle: string;
  prizeName: string;
  prizeDescription: string;
  imageUrl: string;
  entryFeeWei: string;
  maxEntries: number;
  startTime: number;
  endTime: number;
  winnerAddress?: string;
  status: 'active' | 'completed' | 'cancelled';
  registeredIpNftContract?: string;
  registeredIpNftTokenId?: string;
  participants: Participant[];
}

export interface Participant {
  participantId: string;
  drawId: string;
  participantAddress: string;
  registrationTime: number;
  entryTxHash: string;
}

export interface Creator {
  creatorAddress: string;
  farcasterHandle: string;
  bio: string;
  profileImageUrl: string;
  draws: Draw[];
}

export interface DrawFormData {
  prizeName: string;
  prizeDescription: string;
  imageFile?: File;
  entryFeeGwei: number;
  maxEntries: number;
  durationHours: number;
}

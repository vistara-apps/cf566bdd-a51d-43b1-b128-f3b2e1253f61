export const DRAW_CONTRACT_ADDRESS = '0x1234567890123456789012345678901234567890'; // Placeholder
export const NFT_CONTRACT_ADDRESS = '0x0987654321098765432109876543210987654321'; // Placeholder

export const GWEI_TO_WEI = 1000000000n;
export const DEFAULT_ENTRY_FEE_GWEI = 1;
export const CREATOR_FEE_PERCENTAGE = 10;

export const DRAW_STATUSES = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const FRAME_BUTTONS = {
  VIEW_DRAWS: 'View Draws',
  CREATE_DRAW: 'Create Draw',
  ENTER_DRAW: 'Enter Draw',
  VIEW_DETAILS: 'View Details',
  CLAIM_PRIZE: 'Claim Prize',
} as const;

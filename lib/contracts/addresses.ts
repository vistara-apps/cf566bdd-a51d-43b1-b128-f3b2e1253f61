// Contract addresses for different networks

export const CONTRACT_ADDRESSES = {
  // Base Mainnet
  8453: {
    drawEngine: "0x0000000000000000000000000000000000000000", // To be deployed
    cryptoDrawNFT: "0x0000000000000000000000000000000000000000", // To be deployed
  },
  // Base Sepolia (Testnet)
  84532: {
    drawEngine: "0x0000000000000000000000000000000000000000", // To be deployed
    cryptoDrawNFT: "0x0000000000000000000000000000000000000000", // To be deployed
  },
  // Local development
  1337: {
    drawEngine: "0x0000000000000000000000000000000000000000", // To be deployed
    cryptoDrawNFT: "0x0000000000000000000000000000000000000000", // To be deployed
  },
} as const;

export type SupportedChainId = keyof typeof CONTRACT_ADDRESSES;

export function getContractAddresses(chainId: number) {
  return CONTRACT_ADDRESSES[chainId as SupportedChainId] || CONTRACT_ADDRESSES[84532];
}


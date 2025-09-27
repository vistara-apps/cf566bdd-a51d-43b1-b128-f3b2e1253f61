import { ethers } from 'ethers';
import { DRAW_ENGINE_ABI, CRYPTO_DRAW_NFT_ABI } from './abis';
import { getContractAddresses } from './addresses';
import { Draw, Participant } from '../types';

// Contract interaction utilities

export class DrawEngineContract {
  private contract: ethers.Contract;

  constructor(provider: ethers.Provider, signer?: ethers.Signer, chainId: number = 84532) {
    const addresses = getContractAddresses(chainId);
    this.contract = new ethers.Contract(
      addresses.drawEngine,
      DRAW_ENGINE_ABI,
      signer || provider
    );
  }

  // Create a new draw
  async createDraw(
    prizeName: string,
    prizeDescription: string,
    entryFeeWei: string,
    maxEntries: number,
    durationHours: number,
    nftContract?: string,
    nftTokenId?: string
  ): Promise<string> {
    const tx = await this.contract.createDraw(
      prizeName,
      prizeDescription,
      entryFeeWei,
      maxEntries,
      durationHours,
      nftContract || ethers.ZeroAddress,
      nftTokenId || 0
    );
    const receipt = await tx.wait();
    // Extract drawId from event logs
    const event = receipt.logs.find((log: any) =>
      log.topics[0] === ethers.id("DrawCreated(uint256,address,string,uint256,uint256,uint256)")
    );
    if (event) {
      const drawId = ethers.toBigInt(event.topics[1]);
      return drawId.toString();
    }
    throw new Error("Draw creation failed - no event found");
  }

  // Enter a draw
  async enterDraw(drawId: string, entryFeeWei: string): Promise<string> {
    const tx = await this.contract.enterDraw(drawId, { value: entryFeeWei });
    const receipt = await tx.wait();
    return receipt.hash;
  }

  // Select winner for a draw
  async selectWinner(drawId: string): Promise<{ winner: string; randomNumber: string }> {
    const tx = await this.contract.selectWinner(drawId);
    const receipt = await tx.wait();

    // Extract winner from event logs
    const event = receipt.logs.find((log: any) =>
      log.topics[0] === ethers.id("WinnerSelected(uint256,address,uint256)")
    );
    if (event) {
      const winner = ethers.getAddress("0x" + event.topics[2].slice(26));
      const randomNumber = ethers.toBigInt(event.data);
      return { winner, randomNumber: randomNumber.toString() };
    }
    throw new Error("Winner selection failed - no event found");
  }

  // Cancel a draw
  async cancelDraw(drawId: string): Promise<string> {
    const tx = await this.contract.cancelDraw(drawId);
    const receipt = await tx.wait();
    return receipt.hash;
  }

  // Get draw information
  async getDraw(drawId: string): Promise<Draw> {
    const drawData = await this.contract.getDraw(drawId);
    const participants = await this.getParticipants(drawId);

    return {
      drawId: drawData[0].toString(),
      creatorAddress: drawData[1],
      creatorHandle: '', // Would need to fetch from Farcaster
      prizeName: drawData[2],
      prizeDescription: drawData[3],
      imageUrl: '', // Would need to fetch from IPFS or external source
      entryFeeWei: drawData[4].toString(),
      maxEntries: Number(drawData[5]),
      startTime: Number(drawData[6]),
      endTime: Number(drawData[7]),
      winnerAddress: drawData[8] !== ethers.ZeroAddress ? drawData[8] : undefined,
      status: this.mapStatus(Number(drawData[9])),
      registeredIpNftContract: drawData[10] !== ethers.ZeroAddress ? drawData[10] : undefined,
      registeredIpNftTokenId: drawData[11] !== 0n ? drawData[11].toString() : undefined,
      participants,
    };
  }

  // Get participants for a draw
  async getParticipants(drawId: string): Promise<Participant[]> {
    const participantAddresses = await this.contract.getParticipants(drawId);
    // Note: In a real implementation, you'd need to store more participant data on-chain
    // For now, we'll create basic participant objects
    return participantAddresses.map((address: string, index: number) => ({
      participantId: `${drawId}-${index}`,
      drawId,
      participantAddress: address,
      registrationTime: 0, // Would need to be stored on-chain
      entryTxHash: '', // Would need to be tracked
    }));
  }

  // Get active draw IDs
  async getActiveDrawIds(): Promise<string[]> {
    const ids = await this.contract.getActiveDrawIds();
    return ids.map((id: bigint) => id.toString());
  }

  private mapStatus(status: number): 'active' | 'completed' | 'cancelled' {
    switch (status) {
      case 0: return 'active';
      case 1: return 'completed';
      case 2: return 'cancelled';
      default: return 'active';
    }
  }
}

export class CryptoDrawNFTContract {
  private contract: ethers.Contract;

  constructor(provider: ethers.Provider, signer?: ethers.Signer, chainId: number = 84532) {
    const addresses = getContractAddresses(chainId);
    this.contract = new ethers.Contract(
      addresses.cryptoDrawNFT,
      CRYPTO_DRAW_NFT_ABI,
      signer || provider
    );
  }

  // Register IP as NFT
  async registerIP(
    title: string,
    description: string,
    imageUrl: string,
    metadataURI: string
  ): Promise<string> {
    const tx = await this.contract.registerIP(title, description, imageUrl, metadataURI);
    const receipt = await tx.wait();

    // Extract tokenId from event logs
    const event = receipt.logs.find((log: any) =>
      log.topics[0] === ethers.id("IPRegistered(uint256,address,string,string)")
    );
    if (event) {
      const tokenId = ethers.toBigInt(event.topics[1]);
      return tokenId.toString();
    }
    throw new Error("IP registration failed - no event found");
  }

  // Associate NFT with draw
  async associateWithDraw(tokenId: string, drawId: string): Promise<string> {
    const tx = await this.contract.associateWithDraw(tokenId, drawId);
    const receipt = await tx.wait();
    return receipt.hash;
  }

  // Get IP metadata
  async getIPMetadata(tokenId: string): Promise<{
    title: string;
    description: string;
    imageUrl: string;
    creator: string;
    createdAt: number;
    drawId: string;
  }> {
    const metadata = await this.contract.getIPMetadata(tokenId);
    return {
      title: metadata[0],
      description: metadata[1],
      imageUrl: metadata[2],
      creator: metadata[3],
      createdAt: Number(metadata[4]),
      drawId: metadata[5].toString(),
    };
  }

  // Get tokens owned by address
  async getTokensByOwner(owner: string): Promise<string[]> {
    const tokenIds = await this.contract.getTokensByOwner(owner);
    return tokenIds.map((id: bigint) => id.toString());
  }

  // Get tokens created by address
  async getTokensByCreator(creator: string): Promise<string[]> {
    const tokenIds = await this.contract.getTokensByCreator(creator);
    return tokenIds.map((id: bigint) => id.toString());
  }

  // Update token URI
  async updateTokenURI(tokenId: string, newURI: string): Promise<string> {
    const tx = await this.contract.updateTokenURI(tokenId, newURI);
    const receipt = await tx.wait();
    return receipt.hash;
  }

  // Burn IP NFT
  async burnIP(tokenId: string): Promise<string> {
    const tx = await this.contract.burnIP(tokenId);
    const receipt = await tx.wait();
    return receipt.hash;
  }

  // Get token URI
  async getTokenURI(tokenId: string): Promise<string> {
    return await this.contract.tokenURI(tokenId);
  }

  // Check if address owns token
  async ownerOf(tokenId: string): Promise<string> {
    return await this.contract.ownerOf(tokenId);
  }
}


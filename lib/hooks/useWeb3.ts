'use client';

import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { DrawEngineContract, CryptoDrawNFTContract } from '../contracts/interactions';
import { Draw, Participant } from '../types';

// Web3 hook for managing blockchain interactions

export function useWeb3() {
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  const [address, setAddress] = useState<string>('');
  const [chainId, setChainId] = useState<number>(84532); // Default to Base Sepolia
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  // Initialize provider
  useEffect(() => {
    if (typeof window !== 'undefined' && window.ethereum) {
      const browserProvider = new ethers.BrowserProvider(window.ethereum);
      setProvider(browserProvider);
    }
  }, []);

  // Connect wallet
  const connect = useCallback(async () => {
    if (!provider) {
      throw new Error('No provider available');
    }

    setIsConnecting(true);
    try {
      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' });

      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const network = await provider.getNetwork();

      setSigner(signer);
      setAddress(address);
      setChainId(Number(network.chainId));
      setIsConnected(true);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      throw error;
    } finally {
      setIsConnecting(false);
    }
  }, [provider]);

  // Disconnect wallet
  const disconnect = useCallback(() => {
    setSigner(null);
    setAddress('');
    setIsConnected(false);
  }, []);

  // Switch network to Base
  const switchToBase = useCallback(async (testnet: boolean = true) => {
    if (!window.ethereum) {
      throw new Error('No Ethereum provider found');
    }

    const targetChainId = testnet ? '0x14a34' : '0x2105'; // Base Sepolia : Base Mainnet
    const targetChainName = testnet ? 'Base Sepolia' : 'Base';
    const targetRpcUrl = testnet
      ? 'https://sepolia.base.org'
      : 'https://developer-rpc.base.org';

    try {
      // Try to switch to the network
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: targetChainId }],
      });
    } catch (switchError: any) {
      // If network doesn't exist, add it
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: targetChainId,
                chainName: targetChainName,
                nativeCurrency: {
                  name: 'Ether',
                  symbol: 'ETH',
                  decimals: 18,
                },
                rpcUrls: [targetRpcUrl],
                blockExplorerUrls: [
                  testnet
                    ? 'https://sepolia.basescan.org'
                    : 'https://basescan.org',
                ],
              },
            ],
          });
        } catch (addError) {
          throw new Error('Failed to add Base network');
        }
      } else {
        throw switchError;
      }
    }
  }, []);

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnect();
        } else {
          setAddress(accounts[0]);
        }
      };

      const handleChainChanged = (chainId: string) => {
        setChainId(parseInt(chainId, 16));
        // Reload the page as recommended by MetaMask
        window.location.reload();
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [disconnect]);

  return {
    provider,
    signer,
    address,
    chainId,
    isConnected,
    isConnecting,
    connect,
    disconnect,
    switchToBase,
  };
}

// Hook for DrawEngine contract interactions
export function useDrawEngine() {
  const { provider, signer, chainId } = useWeb3();
  const [contract, setContract] = useState<DrawEngineContract | null>(null);

  useEffect(() => {
    if (provider) {
      const drawContract = new DrawEngineContract(provider, signer, chainId);
      setContract(drawContract);
    }
  }, [provider, signer, chainId]);

  const createDraw = useCallback(async (
    prizeName: string,
    prizeDescription: string,
    entryFeeWei: string,
    maxEntries: number,
    durationHours: number,
    nftContract?: string,
    nftTokenId?: string
  ): Promise<string> => {
    if (!contract) throw new Error('Contract not initialized');
    return await contract.createDraw(
      prizeName,
      prizeDescription,
      entryFeeWei,
      maxEntries,
      durationHours,
      nftContract,
      nftTokenId
    );
  }, [contract]);

  const enterDraw = useCallback(async (
    drawId: string,
    entryFeeWei: string
  ): Promise<string> => {
    if (!contract) throw new Error('Contract not initialized');
    return await contract.enterDraw(drawId, entryFeeWei);
  }, [contract]);

  const selectWinner = useCallback(async (drawId: string) => {
    if (!contract) throw new Error('Contract not initialized');
    return await contract.selectWinner(drawId);
  }, [contract]);

  const cancelDraw = useCallback(async (drawId: string) => {
    if (!contract) throw new Error('Contract not initialized');
    return await contract.cancelDraw(drawId);
  }, [contract]);

  const getDraw = useCallback(async (drawId: string): Promise<Draw> => {
    if (!contract) throw new Error('Contract not initialized');
    return await contract.getDraw(drawId);
  }, [contract]);

  const getActiveDrawIds = useCallback(async (): Promise<string[]> => {
    if (!contract) throw new Error('Contract not initialized');
    return await contract.getActiveDrawIds();
  }, [contract]);

  return {
    createDraw,
    enterDraw,
    selectWinner,
    cancelDraw,
    getDraw,
    getActiveDrawIds,
  };
}

// Hook for CryptoDrawNFT contract interactions
export function useCryptoDrawNFT() {
  const { provider, signer, chainId } = useWeb3();
  const [contract, setContract] = useState<CryptoDrawNFTContract | null>(null);

  useEffect(() => {
    if (provider) {
      const nftContract = new CryptoDrawNFTContract(provider, signer, chainId);
      setContract(nftContract);
    }
  }, [provider, signer, chainId]);

  const registerIP = useCallback(async (
    title: string,
    description: string,
    imageUrl: string,
    metadataURI: string
  ): Promise<string> => {
    if (!contract) throw new Error('Contract not initialized');
    return await contract.registerIP(title, description, imageUrl, metadataURI);
  }, [contract]);

  const associateWithDraw = useCallback(async (
    tokenId: string,
    drawId: string
  ): Promise<string> => {
    if (!contract) throw new Error('Contract not initialized');
    return await contract.associateWithDraw(tokenId, drawId);
  }, [contract]);

  const getIPMetadata = useCallback(async (tokenId: string) => {
    if (!contract) throw new Error('Contract not initialized');
    return await contract.getIPMetadata(tokenId);
  }, [contract]);

  const getTokensByOwner = useCallback(async (owner: string): Promise<string[]> => {
    if (!contract) throw new Error('Contract not initialized');
    return await contract.getTokensByOwner(owner);
  }, [contract]);

  const getTokensByCreator = useCallback(async (creator: string): Promise<string[]> => {
    if (!contract) throw new Error('Contract not initialized');
    return await contract.getTokensByCreator(creator);
  }, [contract]);

  return {
    registerIP,
    associateWithDraw,
    getIPMetadata,
    getTokensByOwner,
    getTokensByCreator,
  };
}

// Type declarations for window.ethereum
declare global {
  interface Window {
    ethereum?: any;
  }
}


# CryptoDraw Verified

A Farcaster MiniApp that allows creators to host blockchain-verified draws for their digital creations, ensuring fairness and protecting IP.

## Features

- **Blockchain Draw Engine**: Smart contract-managed draws with verifiable random selection
- **Creator IP Registration**: Mint creative works as NFTs for proof of ownership
- **Real-time Draw Auditing**: Complete transparency with on-chain verification
- **Frame Integration**: Seamless participation within Farcaster frames

## Tech Stack

- **Frontend**: Next.js 15 with App Router, React 19, TypeScript
- **Blockchain**: Base chain integration with OnchainKit
- **Styling**: Tailwind CSS with cyberpunk gaming theme
- **Wallet**: OnchainKit wallet components

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

Add your OnchainKit API key:
```
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Theme System

The app supports multiple blockchain themes:
- **Default**: Cyberpunk gaming with neon green accents
- **CELO**: Black background with yellow accents
- **Solana**: Dark purple with magenta accents
- **Base**: Dark blue with Base blue accents
- **Coinbase**: Dark navy with Coinbase blue accents

Visit `/theme-preview` to see all themes in action.

## Frame Integration

The app includes Farcaster Frame support with:
- Dynamic frame images
- Interactive buttons for draw participation
- Webhook endpoints for frame actions

## Smart Contract Integration

The app is designed to integrate with:
- Draw management smart contracts
- ERC-721 NFT contracts for IP registration
- Base chain for low-cost transactions

## Development

- All React components use `.tsx` extensions
- TypeScript strict mode enabled
- Tailwind CSS with custom cyberpunk design system
- OnchainKit for blockchain interactions
- Mobile-first responsive design

## License

MIT License - see LICENSE file for details.

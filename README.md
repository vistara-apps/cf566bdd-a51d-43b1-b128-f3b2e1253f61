# CryptoDraw Verified

A Farcaster MiniApp for hosting blockchain-verified draws for digital creations, ensuring fairness and protecting IP through on-chain transparency.

## 🚀 Features

- **Blockchain Draw Engine**: Smart contract-based draw system with verifiable randomness
- **IP Registration**: Mint digital creations as NFTs for proof of ownership
- **Real-time Auditing**: Complete transparency with on-chain verification
- **Frame Integration**: Seamless participation within Farcaster frames
- **Base Network**: Built on Base for low-cost, fast transactions

## 🏗️ Architecture

### Smart Contracts
- **DrawEngine.sol**: Core contract managing draws, participants, and winner selection
- **CryptoDrawNFT.sol**: ERC-721 contract for IP registration and ownership

### Frontend
- **Next.js 15**: React framework with TypeScript
- **Tailwind CSS**: Utility-first CSS framework
- **Ethers.js**: Ethereum blockchain interaction
- **Farcaster MiniApp SDK**: Frame integration

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- MetaMask or compatible Web3 wallet
- Base network access

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create a `.env.local` file:

```env
# Contract addresses (update after deployment)
NEXT_PUBLIC_DRAW_ENGINE_ADDRESS=0x...
NEXT_PUBLIC_NFT_CONTRACT_ADDRESS=0x...

# Optional: For contract deployment
PRIVATE_KEY=your_private_key_here
BASESCAN_API_KEY=your_basescan_api_key
```

### 3. Deploy Smart Contracts

```bash
# Install Hardhat dependencies
npm install

# Deploy to Base Sepolia (testnet)
npx hardhat run scripts/deploy.js --network baseSepolia

# Or deploy to Base Mainnet
npx hardhat run scripts/deploy.js --network base
```

Update the contract addresses in `lib/contracts/addresses.ts` and `.env.local`.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 🔧 Smart Contract Development

### Compile Contracts

```bash
npx hardhat compile
```

### Run Tests

```bash
npx hardhat test
```

### Deploy Locally

```bash
npx hardhat node
npx hardhat run scripts/deploy.js --network localhost
```

## 🎨 Design System

The app uses a custom design system with semantic tokens:

- **Colors**: Primary (hsl(240, 80%, 55%)), Accent, Background variants
- **Typography**: Display, Heading, Body, Caption scales
- **Spacing**: Consistent spacing scale (8px, 12px, 20px, 32px)
- **Components**: Reusable UI components with consistent styling

## 🔐 Security Features

- **On-chain Verification**: All draw operations recorded immutably
- **IP Protection**: NFT-based ownership proof
- **Transparent Randomness**: Verifiable winner selection
- **Platform Fees**: 10% fee distributed to platform wallet

## 📱 Farcaster Integration

The app is designed as a Farcaster MiniApp with frame support:

- Interactive frames for draw participation
- Social sharing of active draws
- Real-time updates within Farcaster

## 🧪 Testing

### Unit Tests

```bash
npm run test
```

### Contract Tests

```bash
npx hardhat test
```

## 📦 Deployment

### Frontend Deployment

```bash
npm run build
npm run start
```

### Contract Verification

```bash
npx hardhat verify --network base CONTRACT_ADDRESS
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## ⚠️ Disclaimer

This is experimental software. Use at your own risk. Always test thoroughly before deploying to mainnet.

## 📞 Support

For support, please open an issue on GitHub or reach out on Farcaster.


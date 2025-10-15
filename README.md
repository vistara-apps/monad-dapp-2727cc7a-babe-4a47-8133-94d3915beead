# Monad Builder Card

A professional, verifiable on-chain identity platform for Monad builders.

## Features

- **Automated Profile Generation**: Automatically creates builder profiles from on-chain activity
- **Verifiable Reputation**: Trust scores and reputation metrics based on blockchain data
- **Shareable Content**: Easy sharing with ERC-8004 receipt minting for social proof
- **Achievement System**: Badges and milestones for builder accomplishments
- **Project Showcase**: Display deployed contracts and development activity

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Tech Stack

- Next.js 15 with App Router
- React 19
- Wagmi v2 for wallet integration
- Viem v2 for blockchain interactions
- Tailwind CSS for styling
- TypeScript

## Monad Integration

- Chain ID: 10143 (Monad Testnet)
- RPC: https://testnet.monad.xyz
- Explorer: https://testnet.monad.xyz
- Native Token: MON

## Usage

1. Connect your wallet (MetaMask, WalletConnect, or Coinbase Wallet)
2. Create your builder profile (automatically generated from on-chain data)
3. Customize your profile with bio, social links, and project details
4. Share your profile and mint verifiable receipts
5. Earn achievements and build your reputation

## Profile Features

- **Trust Score**: Calculated from on-chain activity and community endorsements
- **Reputation Score**: Aggregate metric of builder contributions
- **Project Showcase**: Display deployed contracts with deployment history
- **Achievement Badges**: Unlock milestones and recognition
- **Social Integration**: Link GitHub, Twitter, and personal websites
- **Privacy Controls**: Manage visibility of on-chain data

## Development

The application uses standard Tailwind CSS classes only. No custom design tokens or CSS variables are used in Tailwind classes.

## License

MIT

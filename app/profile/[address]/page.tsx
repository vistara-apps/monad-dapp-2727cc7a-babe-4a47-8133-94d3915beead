'use client';

import { use } from 'react';
import { BuilderProfile } from '../../components/BuilderProfile';
import { WalletConnect } from '../../components/WalletConnect';

export default function ProfilePage({ params }: { params: Promise<{ address: string }> }) {
  const { address } = use(params);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold text-purple-400 mb-2">
              Monad Builder Card
            </h1>
            <p className="text-gray-400 text-lg">
              Verifiable on-chain professional identity
            </p>
          </div>
          <WalletConnect />
        </header>

        <BuilderProfile address={address} />
      </div>
    </main>
  );
}

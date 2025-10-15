'use client';

import { useAccount } from 'wagmi';
import { WalletConnect } from './components/WalletConnect';
import { BuilderProfile } from './components/BuilderProfile';
import { CreateProfile } from './components/CreateProfile';
import { useState } from 'react';

export default function Home() {
  const { address, isConnected } = useAccount();
  const [hasProfile, setHasProfile] = useState(false);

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

        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="bg-gray-900 rounded-lg p-12 shadow-xl border border-purple-500 border-opacity-20 max-w-2xl">
              <h2 className="text-3xl font-bold text-white mb-4">
                Welcome to Monad Builder Card
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Create your verifiable builder profile and showcase your on-chain achievements
              </p>
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Connect Your Wallet</h3>
                    <p className="text-gray-400">Link your Monad wallet to get started</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Create Your Profile</h3>
                    <p className="text-gray-400">Automatically generate your builder card from on-chain activity</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Share & Earn Recognition</h3>
                    <p className="text-gray-400">Share your profile and mint verifiable receipts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : !hasProfile ? (
          <CreateProfile onProfileCreated={() => setHasProfile(true)} />
        ) : (
          <BuilderProfile address={address!} />
        )}
      </div>
    </main>
  );
}

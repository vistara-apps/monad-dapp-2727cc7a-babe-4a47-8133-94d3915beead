'use client';

import { useState } from 'react';
import { useAccount, useSwitchChain } from 'wagmi';
import { monadTestnet } from '../providers';
import { Loader2, Sparkles } from 'lucide-react';

interface CreateProfileProps {
  onProfileCreated: () => void;
}

export function CreateProfile({ onProfileCreated }: CreateProfileProps) {
  const { chain } = useAccount();
  const { switchChain } = useSwitchChain();
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateProfile = async () => {
    if (chain?.id !== monadTestnet.id) {
      await switchChain({ chainId: monadTestnet.id });
    }

    setIsCreating(true);
    
    // Simulate profile creation with on-chain data fetching
    setTimeout(() => {
      setIsCreating(false);
      onProfileCreated();
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-gray-900 rounded-lg p-12 shadow-xl border border-purple-500 border-opacity-20 max-w-2xl text-center">
        <div className="w-20 h-20 bg-purple-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Sparkles className="w-10 h-10 text-purple-400" />
        </div>
        
        <h2 className="text-3xl font-bold text-white mb-4">
          Create Your Builder Card
        </h2>
        
        <p className="text-gray-300 text-lg mb-8">
          We'll automatically generate your profile by analyzing your on-chain activity on Monad Testnet
        </p>

        <div className="bg-gray-800 rounded-lg p-6 mb-8 text-left">
          <h3 className="text-white font-semibold mb-4">What we'll include:</h3>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              Smart contract deployments
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              Transaction history and activity
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              Trust score based on on-chain behavior
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              Achievements and milestones
            </li>
          </ul>
        </div>

        <button
          onClick={handleCreateProfile}
          disabled={isCreating}
          className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-8 py-4 rounded-lg transition-colors shadow-lg font-semibold text-lg flex items-center justify-center gap-2"
        >
          {isCreating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Creating Your Profile...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Create My Builder Card
            </>
          )}
        </button>

        <p className="text-gray-500 text-sm mt-4">
          This will analyze your wallet's on-chain activity
        </p>
      </div>
    </div>
  );
}

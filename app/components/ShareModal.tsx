'use client';

import { useState } from 'react';
import { X, Copy, Check, Twitter, Link as LinkIcon } from 'lucide-react';
import { useSendTransaction, useSwitchChain, useAccount } from 'wagmi';
import { parseEther } from 'viem';
import { monadTestnet } from '../providers';

interface ShareModalProps {
  profileUrl: string;
  onClose: () => void;
}

export function ShareModal({ profileUrl, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [isMinting, setIsMinting] = useState(false);
  const { sendTransaction } = useSendTransaction();
  const { switchChain } = useSwitchChain();
  const { chain } = useAccount();

  const handleCopy = () => {
    navigator.clipboard.writeText(profileUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMintReceipt = async () => {
    if (chain?.id !== monadTestnet.id) {
      await switchChain({ chainId: monadTestnet.id });
    }

    setIsMinting(true);
    
    // In production, this would call the ERC-8004 contract
    // For now, we'll simulate with a simple transaction
    try {
      await sendTransaction({
        to: '0x0000000000000000000000000000000000000000',
        value: parseEther('0'),
      });
    } catch (error) {
      console.error('Minting failed:', error);
    } finally {
      setIsMinting(false);
    }
  };

  const shareOnTwitter = () => {
    const text = encodeURIComponent('Check out my Monad Builder Card! 🚀');
    const url = encodeURIComponent(profileUrl);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-lg p-8 max-w-md w-full shadow-xl border border-purple-500 border-opacity-20">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">Share Your Profile</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Copy Link */}
          <div className="bg-gray-800 rounded-lg p-4">
            <label className="text-sm text-gray-400 mb-2 block">Profile URL</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={profileUrl}
                readOnly
                className="flex-1 bg-gray-700 text-white px-3 py-2 rounded text-sm font-mono"
              />
              <button
                onClick={handleCopy}
                className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded transition-colors flex items-center gap-2"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="space-y-2">
            <button
              onClick={shareOnTwitter}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Twitter className="w-5 h-5" />
              Share on Twitter
            </button>

            <button
              onClick={handleMintReceipt}
              disabled={isMinting}
              className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <LinkIcon className="w-5 h-5" />
              {isMinting ? 'Minting Receipt...' : 'Mint Share Receipt (ERC-8004)'}
            </button>
          </div>

          <p className="text-gray-500 text-sm text-center">
            Minting a share receipt creates verifiable on-chain proof of your profile promotion
          </p>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Github, Twitter, Globe, Share2, Award, TrendingUp, Eye, ExternalLink } from 'lucide-react';
import { ShareModal } from './ShareModal';
import { ProjectCard } from './ProjectCard';
import { AchievementBadge } from './AchievementBadge';
import { AnalyticsCard } from './AnalyticsCard';

interface BuilderProfileProps {
  address: string;
}

export function BuilderProfile({ address }: BuilderProfileProps) {
  const [showShareModal, setShowShareModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Mock data - in production, this would come from on-chain indexer
  const profile = {
    displayName: 'Builder',
    bio: 'Full-stack developer building on Monad. Focused on DeFi protocols and NFT infrastructure.',
    avatarUrl: '',
    githubLink: 'https://github.com/builder',
    twitterLink: 'https://twitter.com/builder',
    websiteLink: 'https://builder.dev',
    trustScore: 87,
    reputationScore: 1250,
    profileViews: 342,
    profileShares: 28,
  };

  const projects = [
    {
      id: '1',
      name: 'DeFi Swap Protocol',
      description: 'Decentralized exchange protocol with automated market making',
      deployedContracts: 3,
      lastDeployment: '2024-01-15',
      githubRepo: 'https://github.com/builder/defi-swap',
    },
    {
      id: '2',
      name: 'NFT Marketplace',
      description: 'Gas-optimized NFT trading platform leveraging Monad\'s parallel execution',
      deployedContracts: 5,
      lastDeployment: '2024-01-10',
      githubRepo: 'https://github.com/builder/nft-market',
    },
  ];

  const achievements = [
    { id: '1', name: 'First Deployment', description: 'Deployed your first smart contract', icon: '🚀' },
    { id: '2', name: 'Active Builder', description: 'Made 10+ deployments', icon: '⚡' },
    { id: '3', name: 'Community Leader', description: 'Received 5+ endorsements', icon: '👑' },
  ];

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-gray-900 rounded-lg p-8 shadow-xl border border-purple-500 border-opacity-20">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-4xl font-bold text-white">
              {profile.displayName[0]}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">{profile.displayName}</h2>
              <p className="text-gray-400 font-mono text-sm mb-4">
                {address.slice(0, 8)}...{address.slice(-6)}
              </p>
              <p className="text-gray-300 max-w-2xl">{profile.bio}</p>
            </div>
          </div>
          <button
            onClick={() => setShowShareModal(true)}
            className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors shadow-md"
          >
            <Share2 className="w-4 h-4" />
            Share Profile
          </button>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4 mb-6">
          {profile.githubLink && (
            <a
              href={profile.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors"
            >
              <Github className="w-5 h-5" />
              <span className="text-sm">GitHub</span>
            </a>
          )}
          {profile.twitterLink && (
            <a
              href={profile.twitterLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors"
            >
              <Twitter className="w-5 h-5" />
              <span className="text-sm">Twitter</span>
            </a>
          )}
          {profile.websiteLink && (
            <a
              href={profile.websiteLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors"
            >
              <Globe className="w-5 h-5" />
              <span className="text-sm">Website</span>
            </a>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center gap-2 text-purple-400 mb-2">
              <Award className="w-5 h-5" />
              <span className="text-sm font-semibold">Trust Score</span>
            </div>
            <p className="text-3xl font-bold text-white">{profile.trustScore}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-400 mb-2">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-semibold">Reputation</span>
            </div>
            <p className="text-3xl font-bold text-white">{profile.reputationScore}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center gap-2 text-green-400 mb-2">
              <Eye className="w-5 h-5" />
              <span className="text-sm font-semibold">Profile Views</span>
            </div>
            <p className="text-3xl font-bold text-white">{profile.profileViews}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center gap-2 text-yellow-400 mb-2">
              <Share2 className="w-5 h-5" />
              <span className="text-sm font-semibold">Shares</span>
            </div>
            <p className="text-3xl font-bold text-white">{profile.profileShares}</p>
          </div>
        </div>
      </div>

      {/* Analytics Dashboard */}
      <AnalyticsCard address={address} />

      {/* Achievements */}
      <div className="bg-gray-900 rounded-lg p-8 shadow-xl border border-purple-500 border-opacity-20">
        <h3 className="text-2xl font-bold text-white mb-6">Achievements</h3>
        <div className="grid grid-cols-3 gap-4">
          {achievements.map((achievement) => (
            <AchievementBadge key={achievement.id} achievement={achievement} />
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="bg-gray-900 rounded-lg p-8 shadow-xl border border-purple-500 border-opacity-20">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">Projects</h3>
          <a
            href="https://testnet.monad.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm"
          >
            <span>View on Explorer</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      {showShareModal && (
        <ShareModal
          profileUrl={`https://profile.monad.dev/${address}`}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </div>
  );
}

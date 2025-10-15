'use client';

import { BarChart3, TrendingUp, Activity, Clock, Code2, Zap, Users, Target } from 'lucide-react';
import { useState } from 'react';

interface AnalyticsData {
  dailyActivity: { date: string; transactions: number; gasUsed: number }[];
  topContracts: { address: string; interactions: number; type: string }[];
  activitySummary: {
    totalTransactions: number;
    totalContracts: number;
    avgGasUsed: number;
    peakActivityDay: string;
  };
  skillsDetected: { name: string; confidence: number; category: string }[];
  timeDistribution: { hour: number; activity: number }[];
}

interface AnalyticsCardProps {
  address: string;
}

export function AnalyticsCard({ address }: AnalyticsCardProps) {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  // Mock analytics data - in production, this would come from an indexer/analytics service
  const analyticsData: AnalyticsData = {
    dailyActivity: [
      { date: '2024-01-01', transactions: 12, gasUsed: 450000 },
      { date: '2024-01-02', transactions: 8, gasUsed: 320000 },
      { date: '2024-01-03', transactions: 15, gasUsed: 580000 },
      { date: '2024-01-04', transactions: 20, gasUsed: 750000 },
      { date: '2024-01-05', transactions: 10, gasUsed: 380000 },
      { date: '2024-01-06', transactions: 18, gasUsed: 680000 },
      { date: '2024-01-07', transactions: 14, gasUsed: 520000 },
    ],
    topContracts: [
      { address: '0x1234...5678', interactions: 45, type: 'DeFi Protocol' },
      { address: '0xabcd...ef01', interactions: 32, type: 'NFT Marketplace' },
      { address: '0x9876...5432', interactions: 28, type: 'Token Contract' },
    ],
    activitySummary: {
      totalTransactions: 342,
      totalContracts: 18,
      avgGasUsed: 485000,
      peakActivityDay: 'Thursday',
    },
    skillsDetected: [
      { name: 'Solidity', confidence: 95, category: 'Languages' },
      { name: 'DeFi Development', confidence: 88, category: 'Specialization' },
      { name: 'Smart Contract Security', confidence: 82, category: 'Skills' },
      { name: 'Gas Optimization', confidence: 75, category: 'Skills' },
    ],
    timeDistribution: [
      { hour: 0, activity: 2 },
      { hour: 6, activity: 5 },
      { hour: 9, activity: 15 },
      { hour: 12, activity: 22 },
      { hour: 15, activity: 28 },
      { hour: 18, activity: 20 },
      { hour: 21, activity: 12 },
    ],
  };

  const maxTransactions = Math.max(...analyticsData.dailyActivity.map(d => d.transactions));

  return (
    <div className="bg-gray-900 rounded-lg p-8 shadow-xl border border-purple-500 border-opacity-20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-purple-400" />
          <h3 className="text-2xl font-bold text-white">Activity Analytics</h3>
        </div>
        <div className="flex gap-2">
          {(['7d', '30d', '90d'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                timeRange === range
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 text-blue-400 mb-2">
            <Activity className="w-5 h-5" />
            <span className="text-xs font-semibold uppercase">Total Transactions</span>
          </div>
          <p className="text-2xl font-bold text-white">{analyticsData.activitySummary.totalTransactions}</p>
          <p className="text-xs text-green-400 mt-1">+12% vs last period</p>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 text-purple-400 mb-2">
            <Code2 className="w-5 h-5" />
            <span className="text-xs font-semibold uppercase">Contracts</span>
          </div>
          <p className="text-2xl font-bold text-white">{analyticsData.activitySummary.totalContracts}</p>
          <p className="text-xs text-green-400 mt-1">+3 new this period</p>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 text-yellow-400 mb-2">
            <Zap className="w-5 h-5" />
            <span className="text-xs font-semibold uppercase">Avg Gas Used</span>
          </div>
          <p className="text-2xl font-bold text-white">{(analyticsData.activitySummary.avgGasUsed / 1000).toFixed(0)}K</p>
          <p className="text-xs text-yellow-400 mt-1">Optimized</p>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 text-green-400 mb-2">
            <Clock className="w-5 h-5" />
            <span className="text-xs font-semibold uppercase">Peak Day</span>
          </div>
          <p className="text-xl font-bold text-white">{analyticsData.activitySummary.peakActivityDay}</p>
          <p className="text-xs text-gray-400 mt-1">Most active</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Activity Chart */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-400" />
            Daily Activity Trend
          </h4>
          <div className="space-y-2">
            {analyticsData.dailyActivity.map((day, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-xs text-gray-400 w-16">
                  {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
                <div className="flex-1 bg-gray-700 rounded-full h-6 overflow-hidden relative">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-blue-500 h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                    style={{ width: `${(day.transactions / maxTransactions) * 100}%` }}
                  >
                    <span className="text-xs font-semibold text-white">{day.transactions}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Contracts */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-400" />
            Top Interacted Contracts
          </h4>
          <div className="space-y-3">
            {analyticsData.topContracts.map((contract, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                <div>
                  <p className="text-white font-mono text-sm">{contract.address}</p>
                  <p className="text-gray-400 text-xs mt-1">{contract.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-purple-400 font-semibold">{contract.interactions}</p>
                  <p className="text-gray-500 text-xs">interactions</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Detected */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Code2 className="w-5 h-5 text-green-400" />
            Detected Skills & Expertise
          </h4>
          <div className="space-y-3">
            {analyticsData.skillsDetected.map((skill, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-white font-medium text-sm">{skill.name}</span>
                    <span className="text-gray-500 text-xs ml-2">({skill.category})</span>
                  </div>
                  <span className="text-green-400 text-sm font-semibold">{skill.confidence}%</span>
                </div>
                <div className="bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${skill.confidence}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Time Distribution */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-yellow-400" />
            Activity by Time of Day
          </h4>
          <div className="flex items-end justify-between h-40 gap-2">
            {analyticsData.timeDistribution.map((time, index) => {
              const maxActivity = Math.max(...analyticsData.timeDistribution.map(t => t.activity));
              const height = (time.activity / maxActivity) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-gray-700 rounded-t relative" style={{ height: `${height}%` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-yellow-500 to-orange-500 rounded-t" />
                  </div>
                  <span className="text-xs text-gray-400">{time.hour}:00</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Insights Section */}
      <div className="mt-6 bg-gradient-to-r from-purple-900 to-blue-900 rounded-lg p-6 border border-purple-500 border-opacity-30">
        <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
          <Users className="w-5 h-5 text-purple-300" />
          AI-Generated Insights
        </h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-sm text-gray-200">
            <p className="mb-2">
              <span className="text-green-400 font-semibold">✓</span> Consistent deployment pattern indicates strong project momentum
            </p>
            <p>
              <span className="text-blue-400 font-semibold">→</span> Gas optimization skills show advanced Solidity knowledge
            </p>
          </div>
          <div className="text-sm text-gray-200">
            <p className="mb-2">
              <span className="text-yellow-400 font-semibold">!</span> Most active during afternoon hours (EST timezone)
            </p>
            <p>
              <span className="text-purple-400 font-semibold">★</span> High interaction with DeFi protocols suggests expertise in that domain
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

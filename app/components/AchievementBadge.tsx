'use client';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface AchievementBadgeProps {
  achievement: Achievement;
}

export function AchievementBadge({ achievement }: AchievementBadgeProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 text-center hover:bg-gray-750 transition-colors border border-gray-700 hover:border-yellow-500 hover:border-opacity-30">
      <div className="text-5xl mb-3">{achievement.icon}</div>
      <h4 className="text-white font-semibold mb-1">{achievement.name}</h4>
      <p className="text-gray-400 text-sm">{achievement.description}</p>
    </div>
  );
}

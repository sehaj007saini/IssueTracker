import React, { useState } from 'react';

interface UserPoints {
  total: number;
  level: string;
  nextLevelPoints: number;
  badges: Badge[];
  recentActivities: Activity[];
  redeemableRewards: Reward[];
}

interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earnedDate: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface Activity {
  id: string;
  action: string;
  points: number;
  date: string;
}

interface Reward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  icon: string;
  available: number;
}

const RewardPointsSystem: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'badges' | 'rewards' | 'history'>(
    'overview'
  );

  // Mock user data
  const userPoints: UserPoints = {
    total: 2450,
    level: 'Gold Contributor',
    nextLevelPoints: 550,
    badges: [
      {
        id: '1',
        name: 'First Reporter',
        icon: '🏆',
        description: 'Reported your first issue',
        earnedDate: '2 months ago',
        rarity: 'common',
      },
      {
        id: '2',
        name: 'Community Hero',
        icon: '🦸',
        description: 'Helped resolve 10 community issues',
        earnedDate: '1 month ago',
        rarity: 'rare',
      },
      {
        id: '3',
        name: 'Eagle Eye',
        icon: '👁️',
        description: 'Identified critical infrastructure issues',
        earnedDate: '3 weeks ago',
        rarity: 'epic',
      },
      {
        id: '4',
        name: 'Legend',
        icon: '⭐',
        description: 'Top 10 contributor for 3 consecutive months',
        earnedDate: '1 week ago',
        rarity: 'legendary',
      },
    ],
    recentActivities: [
      { id: '1', action: 'Reported pothole on Main Street', points: 50, date: '2 days ago' },
      { id: '2', action: 'Issue resolved - gained bonus', points: 100, date: '3 days ago' },
      { id: '3', action: 'Added photos to existing report', points: 25, date: '5 days ago' },
      { id: '4', action: 'Verified issue location', points: 20, date: '1 week ago' },
      { id: '5', action: 'Received community upvotes', points: 30, date: '1 week ago' },
    ],
    redeemableRewards: [
      {
        id: '1',
        name: 'Free Municipal Tax Waiver',
        description: '₹500 property tax waiver',
        pointsCost: 1000,
        icon: '💰',
        available: 50,
      },
      {
        id: '2',
        name: 'Public Transport Pass',
        description: '1 month free bus pass',
        pointsCost: 800,
        icon: '🚌',
        available: 100,
      },
      {
        id: '3',
        name: 'Community Center Access',
        description: '3 months premium access',
        pointsCost: 600,
        icon: '🏛️',
        available: 75,
      },
      {
        id: '4',
        name: 'Civic Awards Recognition',
        description: 'Official certificate & recognition',
        pointsCost: 1500,
        icon: '🏅',
        available: 25,
      },
      {
        id: '5',
        name: 'Tree Plantation',
        description: 'Plant tree in your name',
        pointsCost: 500,
        icon: '🌳',
        available: 200,
      },
      {
        id: '6',
        name: 'Gift Voucher',
        description: '₹1000 shopping voucher',
        pointsCost: 2000,
        icon: '🎁',
        available: 30,
      },
    ],
  };

  const progressPercentage = (userPoints.total % 3000) / 30;
  const pointsToNextLevel = userPoints.nextLevelPoints;

  const getBadgeColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return 'from-yellow-400 via-orange-500 to-red-500';
      case 'epic':
        return 'from-purple-400 via-pink-500 to-red-500';
      case 'rare':
        return 'from-blue-400 via-cyan-500 to-teal-500';
      default:
        return 'from-gray-400 via-gray-500 to-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-50 to-sky-50 dark:from-navy-950 dark:to-navy-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-navy-900 dark:text-white mb-2">
            🎖️ Reward Points System
          </h1>
          <p className="text-navy-600 dark:text-navy-300">
            Earn points by contributing to your community and redeem exciting rewards
          </p>
        </div>

        {/* Points Overview Card */}
        <div className="bg-gradient-to-br from-royal-600 to-sky-600 rounded-2xl p-8 text-white shadow-2xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-sm opacity-90 mb-2">Total Points</div>
              <div className="text-5xl font-bold mb-2">{userPoints.total.toLocaleString()}</div>
              <div className="text-sm opacity-90">Current Level: {userPoints.level}</div>
            </div>
            <div className="col-span-2">
              <div className="text-sm opacity-90 mb-3">Progress to Platinum Contributor</div>
              <div className="bg-white/20 rounded-full h-6 overflow-hidden mb-2">
                <div
                  className="bg-white h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <div className="text-sm opacity-90">
                {pointsToNextLevel} points to next level
              </div>
              <div className="mt-4 flex gap-3">
                <button className="px-6 py-2 bg-white text-royal-600 rounded-xl font-semibold hover:bg-opacity-90 transition-all">
                  View Leaderboard
                </button>
                <button className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-white/30 transition-all">
                  Invite Friends
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(['overview', 'badges', 'rewards', 'history'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${
                selectedTab === tab
                  ? 'bg-royal-600 text-white shadow-lg'
                  : 'bg-white dark:bg-navy-800 text-navy-700 dark:text-navy-300 hover:bg-royal-50 dark:hover:bg-navy-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {selectedTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ways to Earn Points */}
            <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4">
                💡 Ways to Earn Points
              </h3>
              <div className="space-y-4">
                {[
                  { action: 'Report an issue', points: 50, icon: '📝' },
                  { action: 'Add photos/evidence', points: 25, icon: '📸' },
                  { action: 'Issue gets resolved', points: 100, icon: '✅' },
                  { action: 'Get community upvotes', points: 10, icon: '👍' },
                  { action: 'Verify issue location', points: 20, icon: '📍' },
                  { action: 'Help resolve issue', points: 75, icon: '🔧' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-sky-50 to-blue-50 dark:from-navy-700 dark:to-navy-800 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-medium text-navy-700 dark:text-navy-300">
                        {item.action}
                      </span>
                    </div>
                    <span className="font-bold text-royal-600 dark:text-royal-400">
                      +{item.points} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4">
                📊 Recent Activity
              </h3>
              <div className="space-y-3">
                {userPoints.recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between p-3 bg-navy-50 dark:bg-navy-700 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="text-navy-900 dark:text-white font-medium mb-1">
                        {activity.action}
                      </div>
                      <div className="text-sm text-navy-500 dark:text-navy-400">
                        {activity.date}
                      </div>
                    </div>
                    <div className="text-green-600 dark:text-green-400 font-bold">
                      +{activity.points}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Badges Tab */}
        {selectedTab === 'badges' && (
          <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-6">
              🏆 Earned Badges ({userPoints.badges.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {userPoints.badges.map((badge) => (
                <div
                  key={badge.id}
                  className="relative group cursor-pointer transform transition-all hover:scale-105"
                >
                  <div
                    className={`bg-gradient-to-br ${getBadgeColor(
                      badge.rarity
                    )} rounded-2xl p-6 text-center shadow-lg`}
                  >
                    <div className="text-6xl mb-3">{badge.icon}</div>
                    <div className="text-white font-bold text-lg mb-2">{badge.name}</div>
                    <div className="text-white/80 text-sm mb-2">{badge.description}</div>
                    <div className="text-white/70 text-xs">{badge.earnedDate}</div>
                  </div>
                  <div className="absolute top-2 right-2">
                    <span
                      className={`px-2 py-1 rounded-lg text-xs font-bold ${
                        badge.rarity === 'legendary'
                          ? 'bg-yellow-400 text-yellow-900'
                          : badge.rarity === 'epic'
                          ? 'bg-purple-400 text-purple-900'
                          : badge.rarity === 'rare'
                          ? 'bg-blue-400 text-blue-900'
                          : 'bg-gray-400 text-gray-900'
                      }`}
                    >
                      {badge.rarity.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Rewards Tab */}
        {selectedTab === 'rewards' && (
          <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-6">
              🎁 Redeem Rewards
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userPoints.redeemableRewards.map((reward) => {
                const canAfford = userPoints.total >= reward.pointsCost;
                return (
                  <div
                    key={reward.id}
                    className={`bg-gradient-to-br from-navy-50 to-sky-50 dark:from-navy-700 dark:to-navy-800 rounded-xl p-6 ${
                      canAfford ? 'border-2 border-royal-600' : 'opacity-60'
                    }`}
                  >
                    <div className="text-5xl mb-3">{reward.icon}</div>
                    <h4 className="font-bold text-navy-900 dark:text-white mb-2">
                      {reward.name}
                    </h4>
                    <p className="text-sm text-navy-600 dark:text-navy-300 mb-4">
                      {reward.description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-royal-600 dark:text-royal-400">
                        {reward.pointsCost} pts
                      </span>
                      <span className="text-sm text-navy-500 dark:text-navy-400">
                        {reward.available} left
                      </span>
                    </div>
                    <button
                      disabled={!canAfford}
                      className={`w-full py-3 rounded-xl font-semibold transition-all ${
                        canAfford
                          ? 'bg-royal-600 text-white hover:bg-royal-700'
                          : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? 'Redeem Now' : 'Not Enough Points'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* History Tab */}
        {selectedTab === 'history' && (
          <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-6">
              📜 Points History
            </h3>
            <div className="space-y-3">
              {userPoints.recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-4 bg-navy-50 dark:bg-navy-700 rounded-lg hover:shadow-md transition-all"
                >
                  <div className="flex-1">
                    <div className="text-navy-900 dark:text-white font-medium mb-1">
                      {activity.action}
                    </div>
                    <div className="text-sm text-navy-500 dark:text-navy-400">{activity.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      +{activity.points}
                    </div>
                    <div className="text-xs text-navy-500 dark:text-navy-400">points</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RewardPointsSystem;

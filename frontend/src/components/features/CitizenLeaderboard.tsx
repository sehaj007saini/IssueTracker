import React, { useState, useEffect } from 'react';
import { 
  TrophyIcon, 
  FireIcon,
  SparklesIcon,
  ArrowTrendingUpIcon,
  UserIcon
} from '@heroicons/react/24/outline';

interface LeaderboardUser {
  rank: number;
  id: string;
  name: string;
  avatar: string;
  points: number;
  reportsCount: number;
  resolvedCount: number;
  upvotesReceived: number;
  level: number;
  badge: string;
  trend: 'up' | 'down' | 'same';
  rankChange: number;
}

type TimeRange = 'today' | 'week' | 'month' | 'alltime';

const CitizenLeaderboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>('week');
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [currentUser, setCurrentUser] = useState<LeaderboardUser | null>(null);

  useEffect(() => {
    // Mock data - Replace with actual API call
    const mockLeaderboard: LeaderboardUser[] = [
      {
        rank: 1,
        id: '1',
        name: 'Rajesh Kumar',
        avatar: 'https://ui-avatars.com/api/?name=Rajesh+Kumar&background=FFD700&color=000',
        points: 2850,
        reportsCount: 45,
        resolvedCount: 38,
        upvotesReceived: 320,
        level: 12,
        badge: '🏆 Civic Champion',
        trend: 'up',
        rankChange: 2
      },
      {
        rank: 2,
        id: '2',
        name: 'Priya Sharma',
        avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=C0C0C0&color=000',
        points: 2640,
        reportsCount: 38,
        resolvedCount: 35,
        upvotesReceived: 285,
        level: 11,
        badge: '🦸 Community Hero',
        trend: 'down',
        rankChange: -1
      },
      {
        rank: 3,
        id: '3',
        name: 'Amit Patel',
        avatar: 'https://ui-avatars.com/api/?name=Amit+Patel&background=CD7F32&color=fff',
        points: 2420,
        reportsCount: 32,
        resolvedCount: 28,
        upvotesReceived: 245,
        level: 10,
        badge: '👁️ Eagle Eye',
        trend: 'up',
        rankChange: 1
      },
      {
        rank: 4,
        id: '4',
        name: 'Sneha Reddy',
        avatar: 'https://ui-avatars.com/api/?name=Sneha+Reddy&background=2563EB&color=fff',
        points: 2180,
        reportsCount: 28,
        resolvedCount: 24,
        upvotesReceived: 210,
        level: 9,
        badge: '⚡ Speed Reporter',
        trend: 'same',
        rankChange: 0
      },
      {
        rank: 5,
        id: '5',
        name: 'Vikram Singh',
        avatar: 'https://ui-avatars.com/api/?name=Vikram+Singh&background=0EA5E9&color=fff',
        points: 1950,
        reportsCount: 25,
        resolvedCount: 22,
        upvotesReceived: 180,
        level: 8,
        badge: '✅ Verified Reporter',
        trend: 'up',
        rankChange: 3
      }
    ];

    // Current user (you)
    const mockCurrentUser: LeaderboardUser = {
      rank: 23,
      id: 'current',
      name: 'You',
      avatar: 'https://ui-avatars.com/api/?name=You&background=16A34A&color=fff',
      points: 850,
      reportsCount: 12,
      resolvedCount: 8,
      upvotesReceived: 65,
      level: 5,
      badge: '🎯 First Report',
      trend: 'up',
      rankChange: 5
    };

    setLeaderboard(mockLeaderboard);
    setCurrentUser(mockCurrentUser);
  }, [timeRange]);

  const getMedalEmoji = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return '';
    }
  };

  const getTrendIcon = (trend: string, change: number) => {
    if (trend === 'up') {
      return (
        <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
          <ArrowTrendingUpIcon className="w-4 h-4" />
          <span className="text-xs font-medium">+{change}</span>
        </div>
      );
    }
    if (trend === 'down') {
      return (
        <div className="flex items-center gap-1 text-red-600 dark:text-red-400">
          <ArrowTrendingUpIcon className="w-4 h-4 rotate-180" />
          <span className="text-xs font-medium">{change}</span>
        </div>
      );
    }
    return (
      <span className="text-xs text-gray-500 dark:text-gray-500">—</span>
    );
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-br from-yellow-400 to-yellow-600';
    if (rank === 2) return 'bg-gradient-to-br from-gray-300 to-gray-500';
    if (rank === 3) return 'bg-gradient-to-br from-orange-400 to-orange-600';
    return 'bg-gradient-to-br from-gray-600 to-gray-800';
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl">
            <TrophyIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-navy-900 dark:text-white">
              Citizen Leaderboard
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Top contributors making a difference
            </p>
          </div>
        </div>

        {/* Time Range Filter */}
        <div className="flex gap-2">
          {[
            { value: 'today', label: 'Today' },
            { value: 'week', label: 'This Week' },
            { value: 'month', label: 'This Month' },
            { value: 'alltime', label: 'All Time' }
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => setTimeRange(option.value as TimeRange)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                timeRange === option.value
                  ? 'bg-royal-600 text-white'
                  : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="p-4 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-800">
        <div className="flex items-end justify-center gap-4">
          {/* Rank 2 */}
          {leaderboard[1] && (
            <div className="flex flex-col items-center">
              <div className="relative mb-2">
                <img
                  src={leaderboard[1].avatar}
                  alt={leaderboard[1].name}
                  className="w-16 h-16 rounded-full border-4 border-gray-300"
                />
                <div className="absolute -top-2 -right-2 text-2xl">🥈</div>
              </div>
              <div className="bg-gray-300 rounded-t-lg px-4 py-3 text-center min-w-[100px]">
                <p className="font-bold text-gray-900 text-sm truncate">{leaderboard[1].name}</p>
                <p className="text-xs text-gray-700">{leaderboard[1].points} pts</p>
                <div className="h-12 bg-gray-400 mt-2 rounded-t-lg"></div>
              </div>
            </div>
          )}

          {/* Rank 1 */}
          {leaderboard[0] && (
            <div className="flex flex-col items-center -mt-8">
              <div className="relative mb-2">
                <img
                  src={leaderboard[0].avatar}
                  alt={leaderboard[0].name}
                  className="w-20 h-20 rounded-full border-4 border-yellow-400 ring-4 ring-yellow-200"
                />
                <div className="absolute -top-2 -right-2 text-3xl animate-bounce">🥇</div>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                  <TrophyIcon className="w-6 h-6 text-yellow-500" />
                </div>
              </div>
              <div className="bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-t-lg px-4 py-3 text-center min-w-[100px]">
                <p className="font-bold text-gray-900 text-sm truncate">{leaderboard[0].name}</p>
                <p className="text-xs text-gray-800">{leaderboard[0].points} pts</p>
                <div className="h-20 bg-yellow-600 mt-2 rounded-t-lg"></div>
              </div>
            </div>
          )}

          {/* Rank 3 */}
          {leaderboard[2] && (
            <div className="flex flex-col items-center">
              <div className="relative mb-2">
                <img
                  src={leaderboard[2].avatar}
                  alt={leaderboard[2].name}
                  className="w-16 h-16 rounded-full border-4 border-orange-400"
                />
                <div className="absolute -top-2 -right-2 text-2xl">🥉</div>
              </div>
              <div className="bg-orange-400 rounded-t-lg px-4 py-3 text-center min-w-[100px]">
                <p className="font-bold text-gray-900 text-sm truncate">{leaderboard[2].name}</p>
                <p className="text-xs text-gray-800">{leaderboard[2].points} pts</p>
                <div className="h-8 bg-orange-500 mt-2 rounded-t-lg"></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full Leaderboard */}
      <div className="p-4">
        <div className="space-y-2">
          {leaderboard.slice(3).map((user) => (
            <div
              key={user.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
            >
              {/* Rank */}
              <div className={`w-8 h-8 rounded-lg ${getRankColor(user.rank)} flex items-center justify-center`}>
                <span className="text-sm font-bold text-white">{user.rank}</span>
              </div>

              {/* Avatar */}
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full border-2 border-gray-200 dark:border-gray-700"
              />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                    {user.name}
                  </p>
                  <span className="text-xs">Lv.{user.level}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-600 dark:text-gray-400">{user.badge}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="text-right">
                <p className="font-bold text-sm text-royal-600 dark:text-royal-400">
                  {user.points} pts
                </p>
                {getTrendIcon(user.trend, user.rankChange)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current User Position */}
      {currentUser && (
        <div className="p-4 bg-gradient-to-r from-royal-50 to-sky-50 dark:from-royal-900/20 dark:to-sky-900/20 border-t-2 border-royal-200 dark:border-royal-800 rounded-b-xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-royal-600 flex items-center justify-center">
              <span className="text-sm font-bold text-white">{currentUser.rank}</span>
            </div>

            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-10 h-10 rounded-full border-2 border-royal-400"
            />

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <UserIcon className="w-4 h-4 text-royal-600 dark:text-royal-400" />
                <p className="font-semibold text-sm text-gray-900 dark:text-white">
                  Your Position
                </p>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400">{currentUser.badge}</p>
            </div>

            <div className="text-right">
              <p className="font-bold text-sm text-royal-600 dark:text-royal-400">
                {currentUser.points} pts
              </p>
              {getTrendIcon(currentUser.trend, currentUser.rankChange)}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-royal-200 dark:border-royal-800">
            <div className="text-center">
              <p className="text-xs text-gray-600 dark:text-gray-400">Reports</p>
              <p className="font-bold text-navy-900 dark:text-white">{currentUser.reportsCount}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-600 dark:text-gray-400">Resolved</p>
              <p className="font-bold text-navy-900 dark:text-white">{currentUser.resolvedCount}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-600 dark:text-gray-400">Upvotes</p>
              <p className="font-bold text-navy-900 dark:text-white">{currentUser.upvotesReceived}</p>
            </div>
          </div>
        </div>
      )}

      {/* How Points Work */}
      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-b-xl">
        <details className="cursor-pointer">
          <summary className="text-sm font-semibold text-blue-900 dark:text-blue-100 flex items-center gap-2">
            <SparklesIcon className="w-4 h-4" />
            How do I earn points?
          </summary>
          <div className="mt-2 text-xs text-blue-800 dark:text-blue-200 space-y-1 ml-6">
            <p>• Report an issue: +10 points</p>
            <p>• Issue gets resolved: +50 points</p>
            <p>• Receive an upvote: +5 points</p>
            <p>• Verify resolution: +20 points</p>
            <p>• Daily login: +2 points</p>
          </div>
        </details>
      </div>
    </div>
  );
};

export default CitizenLeaderboard;

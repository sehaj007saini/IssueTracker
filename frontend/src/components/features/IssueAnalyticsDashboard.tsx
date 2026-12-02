import React, { useState } from 'react';

interface AnalyticsData {
  totalIssues: number;
  resolvedIssues: number;
  avgResolutionTime: number;
  categoryBreakdown: { category: string; count: number; percentage: number }[];
  trendData: { month: string; issues: number; resolved: number }[];
  topContributors: { name: string; issuesReported: number; badge: string }[];
}

const IssueAnalyticsDashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');
  const [selectedMetric, setSelectedMetric] = useState<'issues' | 'resolution' | 'categories'>('issues');

  // Mock data
  const analytics: AnalyticsData = {
    totalIssues: 2847,
    resolvedIssues: 2103,
    avgResolutionTime: 4.2,
    categoryBreakdown: [
      { category: 'Infrastructure', count: 847, percentage: 29.8 },
      { category: 'Sanitation', count: 623, percentage: 21.9 },
      { category: 'Traffic', count: 512, percentage: 18.0 },
      { category: 'Public Safety', count: 445, percentage: 15.6 },
      { category: 'Environment', count: 420, percentage: 14.7 },
    ],
    trendData: [
      { month: 'Jul', issues: 285, resolved: 240 },
      { month: 'Aug', issues: 312, resolved: 268 },
      { month: 'Sep', issues: 298, resolved: 275 },
      { month: 'Oct', issues: 325, resolved: 290 },
      { month: 'Nov', issues: 340, resolved: 310 },
      { month: 'Dec', issues: 287, resolved: 270 },
    ],
    topContributors: [
      { name: 'Rajesh Kumar', issuesReported: 47, badge: 'gold' },
      { name: 'Priya Sharma', issuesReported: 38, badge: 'silver' },
      { name: 'Amit Patel', issuesReported: 32, badge: 'bronze' },
      { name: 'Sneha Singh', issuesReported: 28, badge: 'regular' },
      { name: 'Vikram Rao', issuesReported: 24, badge: 'regular' },
    ],
  };

  const resolutionRate = ((analytics.resolvedIssues / analytics.totalIssues) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-50 to-sky-50 dark:from-navy-950 dark:to-navy-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-navy-900 dark:text-white mb-2">
            📊 Analytics Dashboard
          </h1>
          <p className="text-navy-600 dark:text-navy-300">
            Comprehensive insights and trends for community issues
          </p>
        </div>

        {/* Time Range Selector */}
        <div className="flex gap-4 mb-6">
          {(['week', 'month', 'year'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-6 py-2 rounded-xl font-medium transition-all ${
                timeRange === range
                  ? 'bg-royal-600 text-white shadow-lg'
                  : 'bg-white dark:bg-navy-800 text-navy-700 dark:text-navy-300 hover:bg-royal-50 dark:hover:bg-navy-700'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg border-l-4 border-royal-600">
            <div className="flex items-center justify-between mb-2">
              <span className="text-navy-600 dark:text-navy-300 text-sm font-medium">Total Issues</span>
              <span className="text-2xl">📋</span>
            </div>
            <div className="text-3xl font-bold text-navy-900 dark:text-white mb-1">
              {analytics.totalIssues.toLocaleString()}
            </div>
            <div className="text-sm text-green-600 dark:text-green-400">
              ↑ 12% from last {timeRange}
            </div>
          </div>

          <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg border-l-4 border-green-600">
            <div className="flex items-center justify-between mb-2">
              <span className="text-navy-600 dark:text-navy-300 text-sm font-medium">Resolved</span>
              <span className="text-2xl">✅</span>
            </div>
            <div className="text-3xl font-bold text-navy-900 dark:text-white mb-1">
              {analytics.resolvedIssues.toLocaleString()}
            </div>
            <div className="text-sm text-green-600 dark:text-green-400">
              {resolutionRate}% resolution rate
            </div>
          </div>

          <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg border-l-4 border-sky-600">
            <div className="flex items-center justify-between mb-2">
              <span className="text-navy-600 dark:text-navy-300 text-sm font-medium">Avg Resolution</span>
              <span className="text-2xl">⏱️</span>
            </div>
            <div className="text-3xl font-bold text-navy-900 dark:text-white mb-1">
              {analytics.avgResolutionTime} days
            </div>
            <div className="text-sm text-green-600 dark:text-green-400">
              ↓ 0.5 days faster
            </div>
          </div>

          <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg border-l-4 border-orange-600">
            <div className="flex items-center justify-between mb-2">
              <span className="text-navy-600 dark:text-navy-300 text-sm font-medium">Pending</span>
              <span className="text-2xl">⏳</span>
            </div>
            <div className="text-3xl font-bold text-navy-900 dark:text-white mb-1">
              {(analytics.totalIssues - analytics.resolvedIssues).toLocaleString()}
            </div>
            <div className="text-sm text-orange-600 dark:text-orange-400">
              Requires attention
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Trend Chart */}
          <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4">
              📈 Issue Trends
            </h3>
            <div className="space-y-4">
              {analytics.trendData.map((data, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-navy-600 dark:text-navy-300">{data.month}</span>
                    <span className="text-navy-900 dark:text-white font-medium">
                      {data.issues} issues
                    </span>
                  </div>
                  <div className="relative h-8 bg-navy-100 dark:bg-navy-700 rounded-lg overflow-hidden">
                    <div
                      className="absolute h-full bg-royal-600 rounded-lg"
                      style={{ width: `${(data.issues / 350) * 100}%` }}
                    />
                    <div
                      className="absolute h-full bg-green-500 rounded-lg opacity-70"
                      style={{ width: `${(data.resolved / 350) * 100}%` }}
                    />
                  </div>
                  <div className="flex gap-4 text-xs mt-1">
                    <span className="text-royal-600">Reported: {data.issues}</span>
                    <span className="text-green-600">Resolved: {data.resolved}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4">
              🎯 Category Distribution
            </h3>
            <div className="space-y-4">
              {analytics.categoryBreakdown.map((category, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-navy-700 dark:text-navy-300 font-medium">
                      {category.category}
                    </span>
                    <span className="text-navy-600 dark:text-navy-400">
                      {category.count} ({category.percentage}%)
                    </span>
                  </div>
                  <div className="h-3 bg-navy-100 dark:bg-navy-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        index === 0
                          ? 'bg-royal-600'
                          : index === 1
                          ? 'bg-sky-600'
                          : index === 2
                          ? 'bg-green-600'
                          : index === 3
                          ? 'bg-orange-600'
                          : 'bg-purple-600'
                      }`}
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Contributors */}
        <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-6">
            🏆 Top Contributors
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {analytics.topContributors.map((contributor, index) => (
              <div
                key={index}
                className="text-center p-4 bg-gradient-to-br from-navy-50 to-sky-50 dark:from-navy-700 dark:to-navy-800 rounded-xl"
              >
                <div className="text-4xl mb-2">
                  {contributor.badge === 'gold' && '🥇'}
                  {contributor.badge === 'silver' && '🥈'}
                  {contributor.badge === 'bronze' && '🥉'}
                  {contributor.badge === 'regular' && '⭐'}
                </div>
                <div className="font-bold text-navy-900 dark:text-white mb-1">
                  {contributor.name}
                </div>
                <div className="text-sm text-navy-600 dark:text-navy-300">
                  {contributor.issuesReported} issues
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Options */}
        <div className="mt-6 flex justify-end gap-4">
          <button className="px-6 py-3 bg-white dark:bg-navy-800 text-navy-700 dark:text-navy-300 rounded-xl font-medium hover:bg-navy-50 dark:hover:bg-navy-700 transition-all shadow-lg">
            📄 Export PDF
          </button>
          <button className="px-6 py-3 bg-royal-600 text-white rounded-xl font-medium hover:bg-royal-700 transition-all shadow-lg">
            📊 Export Excel
          </button>
        </div>
      </div>
    </div>
  );
};

export default IssueAnalyticsDashboard;

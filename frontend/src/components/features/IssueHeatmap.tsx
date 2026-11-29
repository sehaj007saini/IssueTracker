import React, { useState, useEffect } from 'react';
import { MapIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';

interface HeatmapData {
  lat: number;
  lng: number;
  intensity: number;
  category: string;
  count: number;
}

const categories = [
  { id: 'all', name: 'All Issues', color: '#DC2626' },
  { id: 'roads', name: 'Roads', color: '#F59E0B' },
  { id: 'water', name: 'Water', color: '#0EA5E9' },
  { id: 'electricity', name: 'Electricity', color: '#FBBF24' },
  { id: 'sanitation', name: 'Sanitation', color: '#8B5CF6' },
  { id: 'safety', name: 'Safety', color: '#EF4444' }
];

const IssueHeatmap: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d' | 'all'>('7d');
  const [showFilters, setShowFilters] = useState(false);
  const [heatmapData, setHeatmapData] = useState<HeatmapData[]>([]);
  const [stats, setStats] = useState({
    totalIssues: 0,
    hotspots: 0,
    mostAffectedArea: ''
  });

  useEffect(() => {
    // Mock data - Replace with actual API call
    const mockData: HeatmapData[] = [
      { lat: 28.6139, lng: 77.2090, intensity: 85, category: 'roads', count: 15 },
      { lat: 28.6129, lng: 77.2290, intensity: 70, category: 'water', count: 12 },
      { lat: 28.7041, lng: 77.1025, intensity: 95, category: 'electricity', count: 20 },
      { lat: 28.5355, lng: 77.3910, intensity: 60, category: 'sanitation', count: 8 },
      { lat: 28.4595, lng: 77.0266, intensity: 75, category: 'safety', count: 14 }
    ];

    setHeatmapData(mockData);
    setStats({
      totalIssues: mockData.reduce((sum, item) => sum + item.count, 0),
      hotspots: mockData.filter(item => item.intensity > 70).length,
      mostAffectedArea: 'Connaught Place'
    });
  }, [selectedCategory, timeRange]);

  const getIntensityColor = (intensity: number) => {
    if (intensity >= 80) return 'bg-red-600';
    if (intensity >= 60) return 'bg-orange-500';
    if (intensity >= 40) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getIntensityLabel = (intensity: number) => {
    if (intensity >= 80) return 'Critical';
    if (intensity >= 60) return 'High';
    if (intensity >= 40) return 'Medium';
    return 'Low';
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapIcon className="w-6 h-6 text-royal-600 dark:text-royal-400" />
            <h3 className="text-lg font-semibold text-navy-900 dark:text-white">
              Issue Heatmap
            </h3>
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <AdjustmentsHorizontalIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
            <p className="text-xs text-blue-600 dark:text-blue-400">Total Issues</p>
            <p className="text-xl font-bold text-blue-900 dark:text-blue-100 mt-1">
              {stats.totalIssues}
            </p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-3">
            <p className="text-xs text-red-600 dark:text-red-400">Hotspots</p>
            <p className="text-xl font-bold text-red-900 dark:text-red-100 mt-1">
              {stats.hotspots}
            </p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-3">
            <p className="text-xs text-purple-600 dark:text-purple-400">Most Affected</p>
            <p className="text-sm font-bold text-purple-900 dark:text-purple-100 mt-1 truncate">
              {stats.mostAffectedArea}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-slate-900">
          {/* Category Filter */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-royal-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:border-royal-600'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Time Range Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Time Range
            </label>
            <div className="flex gap-2">
              {[
                { value: '24h', label: 'Last 24 Hours' },
                { value: '7d', label: 'Last 7 Days' },
                { value: '30d', label: 'Last 30 Days' },
                { value: 'all', label: 'All Time' }
              ].map((range) => (
                <button
                  key={range.value}
                  onClick={() => setTimeRange(range.value as any)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    timeRange === range.value
                      ? 'bg-royal-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Map Placeholder */}
      <div className="relative h-96 bg-gray-100 dark:bg-slate-900 overflow-hidden">
        {/* Simulated Map Grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-8 grid-rows-6 h-full">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="border border-gray-300 dark:border-gray-700"></div>
            ))}
          </div>
        </div>

        {/* Heatmap Points */}
        {heatmapData
          .filter(item => selectedCategory === 'all' || item.category === selectedCategory)
          .map((point, index) => (
            <div
              key={index}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{
                left: `${20 + index * 15}%`,
                top: `${30 + (index % 3) * 20}%`
              }}
            >
              {/* Intensity Circle */}
              <div className={`w-24 h-24 rounded-full ${getIntensityColor(point.intensity)} opacity-30 blur-xl animate-pulse`}></div>
              
              {/* Point Marker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className={`w-6 h-6 rounded-full ${getIntensityColor(point.intensity)} border-2 border-white shadow-lg`}></div>
              </div>

              {/* Tooltip */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-navy-900 text-white rounded-lg p-3 shadow-2xl min-w-[180px]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase">{getIntensityLabel(point.intensity)}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${getIntensityColor(point.intensity)} text-white`}>
                      {point.intensity}%
                    </span>
                  </div>
                  <p className="text-sm mb-1">
                    <span className="text-gray-400">Category:</span> {point.category}
                  </p>
                  <p className="text-sm">
                    <span className="text-gray-400">Issues:</span> {point.count}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {point.lat.toFixed(4)}, {point.lng.toFixed(4)}
                  </p>
                </div>
              </div>
            </div>
          ))}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white dark:bg-slate-800 rounded-lg shadow-lg p-3">
          <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Intensity Level
          </p>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-600 rounded-full"></div>
              <span className="text-xs text-gray-600 dark:text-gray-400">Critical (80%+)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
              <span className="text-xs text-gray-600 dark:text-gray-400">High (60-79%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
              <span className="text-xs text-gray-600 dark:text-gray-400">Medium (40-59%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-xs text-gray-600 dark:text-gray-400">Low (0-39%)</span>
            </div>
          </div>
        </div>

        {/* Category Legend */}
        {selectedCategory !== 'all' && (
          <div className="absolute top-4 right-4 bg-white dark:bg-slate-800 rounded-lg shadow-lg px-3 py-2">
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              Showing: <span className="text-royal-600 dark:text-royal-400">
                {categories.find(c => c.id === selectedCategory)?.name}
              </span>
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 bg-gray-50 dark:bg-slate-900 rounded-b-xl">
        <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
          🗺️ Click on points to view details • Hover to see intensity levels
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-500 text-center mt-1">
          Heatmap updates every 15 minutes based on issue reports
        </p>
      </div>
    </div>
  );
};

export default IssueHeatmap;

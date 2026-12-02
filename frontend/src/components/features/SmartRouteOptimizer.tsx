import React, { useState } from 'react';

interface Route {
  id: string;
  name: string;
  distance: string;
  duration: string;
  trafficLevel: 'low' | 'medium' | 'high';
  issues: string[];
  safetyScore: number;
  recommended: boolean;
  waypoints: string[];
}

const SmartRouteOptimizer: React.FC = () => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [preferences, setPreferences] = useState({
    fastest: true,
    safest: false,
    scenic: false,
    avoidTolls: false,
  });
  const [showResults, setShowResults] = useState(false);

  const routes: Route[] = [
    {
      id: '1',
      name: 'Main Highway Route',
      distance: '12.5 km',
      duration: '18 mins',
      trafficLevel: 'low',
      issues: [],
      safetyScore: 95,
      recommended: true,
      waypoints: ['Start', 'Highway Junction', 'Mall Road', 'Destination'],
    },
    {
      id: '2',
      name: 'City Center Route',
      distance: '10.2 km',
      duration: '25 mins',
      trafficLevel: 'high',
      issues: ['Heavy traffic at Market Square', 'Road repair ongoing'],
      safetyScore: 72,
      recommended: false,
      waypoints: ['Start', 'City Center', 'Market Square', 'Destination'],
    },
    {
      id: '3',
      name: 'Bypass Route',
      distance: '15.8 km',
      duration: '22 mins',
      trafficLevel: 'medium',
      issues: ['Pothole reported on Service Road'],
      safetyScore: 85,
      recommended: false,
      waypoints: ['Start', 'Bypass Entry', 'Service Road', 'Destination'],
    },
  ];

  const handleSearch = () => {
    if (origin && destination) {
      setShowResults(true);
    }
  };

  const getTrafficColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300';
      case 'high':
        return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-50 to-sky-50 dark:from-navy-950 dark:to-navy-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-navy-900 dark:text-white mb-2">
            🗺️ Smart Route Optimizer
          </h1>
          <p className="text-navy-600 dark:text-navy-300">
            Find the best route avoiding reported issues and traffic congestion
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-2">
                📍 Starting Point
              </label>
              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="Enter your location"
                className="w-full px-4 py-3 rounded-xl border-2 border-navy-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-navy-900 dark:text-white focus:ring-2 focus:ring-royal-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-2">
                🎯 Destination
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Enter destination"
                className="w-full px-4 py-3 rounded-xl border-2 border-navy-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-navy-900 dark:text-white focus:ring-2 focus:ring-royal-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Preferences */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-3">
              ⚙️ Route Preferences
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.entries(preferences).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setPreferences({ ...preferences, [key]: !value })}
                  className={`p-3 rounded-xl font-medium transition-all ${
                    value
                      ? 'bg-royal-600 text-white shadow-lg'
                      : 'bg-navy-50 dark:bg-navy-700 text-navy-700 dark:text-navy-300 hover:bg-royal-50 dark:hover:bg-navy-600'
                  }`}
                >
                  {key === 'fastest' && '⚡ Fastest'}
                  {key === 'safest' && '🛡️ Safest'}
                  {key === 'scenic' && '🌳 Scenic'}
                  {key === 'avoidTolls' && '💰 No Tolls'}
                </button>
              ))}
            </div>
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="w-full py-4 bg-royal-600 text-white rounded-xl font-semibold text-lg hover:bg-royal-700 transition-all shadow-lg"
          >
            🔍 Find Best Routes
          </button>
        </div>

        {/* Results */}
        {showResults && (
          <div className="space-y-6">
            {/* Live Traffic Info */}
            <div className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-center gap-4">
                <span className="text-4xl">🚦</span>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">Live Traffic Status</h3>
                  <p className="text-sm opacity-90">
                    Current traffic: Moderate • 3 active issues on your route • Last updated: 2 min
                    ago
                  </p>
                </div>
                <button className="px-4 py-2 bg-white text-sky-600 rounded-lg font-semibold hover:bg-sky-50 transition-all">
                  Refresh
                </button>
              </div>
            </div>

            {/* Route Cards */}
            {routes.map((route) => (
              <div
                key={route.id}
                className={`bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg ${
                  route.recommended
                    ? 'border-4 border-green-500 relative'
                    : 'border-2 border-transparent'
                }`}
              >
                {route.recommended && (
                  <div className="absolute -top-4 left-6 px-4 py-1 bg-green-500 text-white rounded-full text-sm font-bold shadow-lg">
                    ⭐ Recommended Route
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  {/* Route Info */}
                  <div className="md:col-span-2">
                    <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-3">
                      {route.name}
                    </h3>
                    <div className="flex items-center gap-6 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">📏</span>
                        <span className="text-navy-700 dark:text-navy-300">{route.distance}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">⏱️</span>
                        <span className="text-navy-700 dark:text-navy-300">{route.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-lg text-sm font-semibold ${getTrafficColor(
                          route.trafficLevel
                        )}`}
                      >
                        {route.trafficLevel.toUpperCase()} TRAFFIC
                      </span>
                      <div className="flex items-center gap-2">
                        <span>🛡️</span>
                        <span className="text-navy-700 dark:text-navy-300">
                          Safety: {route.safetyScore}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Waypoints */}
                  <div className="md:col-span-2">
                    <div className="text-sm font-semibold text-navy-700 dark:text-navy-300 mb-2">
                      Route Waypoints:
                    </div>
                    <div className="flex items-center gap-2">
                      {route.waypoints.map((waypoint, idx) => (
                        <React.Fragment key={idx}>
                          <span className="px-3 py-1 bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300 rounded-lg text-sm">
                            {waypoint}
                          </span>
                          {idx < route.waypoints.length - 1 && (
                            <span className="text-navy-400">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Issues */}
                {route.issues.length > 0 && (
                  <div className="bg-orange-50 dark:bg-orange-900/20 border-l-4 border-orange-500 rounded-lg p-4 mb-4">
                    <div className="font-semibold text-orange-700 dark:text-orange-300 mb-2 flex items-center gap-2">
                      <span>⚠️</span>
                      <span>Reported Issues on This Route:</span>
                    </div>
                    <ul className="space-y-1">
                      {route.issues.map((issue, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-orange-600 dark:text-orange-400 ml-6"
                        >
                          • {issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3">
                  <button className="flex-1 py-3 bg-royal-600 text-white rounded-xl font-semibold hover:bg-royal-700 transition-all">
                    🗺️ View on Map
                  </button>
                  <button className="flex-1 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all">
                    🧭 Start Navigation
                  </button>
                  <button className="px-6 py-3 bg-white dark:bg-navy-700 text-navy-700 dark:text-navy-300 rounded-xl font-semibold hover:bg-navy-50 dark:hover:bg-navy-600 border-2 border-navy-200 dark:border-navy-600 transition-all">
                    📤 Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick Stats */}
        {!showResults && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg text-center">
              <div className="text-4xl mb-3">🚧</div>
              <div className="text-3xl font-bold text-navy-900 dark:text-white mb-2">23</div>
              <div className="text-navy-600 dark:text-navy-300">Active Road Issues</div>
            </div>
            <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg text-center">
              <div className="text-4xl mb-3">⚠️</div>
              <div className="text-3xl font-bold text-navy-900 dark:text-white mb-2">7</div>
              <div className="text-navy-600 dark:text-navy-300">Traffic Hotspots</div>
            </div>
            <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg text-center">
              <div className="text-4xl mb-3">✅</div>
              <div className="text-3xl font-bold text-navy-900 dark:text-white mb-2">156</div>
              <div className="text-navy-600 dark:text-navy-300">Routes Optimized Today</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartRouteOptimizer;

import { useState } from 'react'

interface NearbyIssue {
  id: number
  title: string
  distance: string
  priority: 'high' | 'medium' | 'low'
  category: string
  votes: number
  status: 'open' | 'in-progress' | 'resolved'
}

export default function NearbyIssuesMap() {
  const [radius, setRadius] = useState(1) // km
  const [issues] = useState<NearbyIssue[]>([
    { id: 1, title: 'Broken street light', distance: '0.3 km', priority: 'high', category: 'Public Safety', votes: 24, status: 'open' },
    { id: 2, title: 'Pothole on main road', distance: '0.5 km', priority: 'high', category: 'Roads', votes: 42, status: 'in-progress' },
    { id: 3, title: 'Garbage pile', distance: '0.8 km', priority: 'medium', category: 'Waste', votes: 15, status: 'open' },
    { id: 4, title: 'Water leakage', distance: '1.0 km', priority: 'low', category: 'Water', votes: 8, status: 'resolved' },
  ])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-danger-600 bg-danger-50 dark:bg-danger-900/20'
      case 'medium': return 'text-warning-600 bg-warning-50 dark:bg-warning-900/20'
      case 'low': return 'text-sky-600 bg-sky-50 dark:bg-sky-900/20'
      default: return 'text-navy-600 bg-navy-50'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-danger-100 dark:bg-danger-900/20 text-danger-700 dark:text-danger-400'
      case 'in-progress': return 'bg-warning-100 dark:bg-warning-900/20 text-warning-700 dark:text-warning-400'
      case 'resolved': return 'bg-success-100 dark:bg-success-900/20 text-success-700 dark:text-success-400'
      default: return 'bg-navy-100 dark:bg-navy-900/20 text-navy-700 dark:text-navy-400'
    }
  }

  return (
    <div className="bg-white dark:bg-navy-800 rounded-xl shadow-lg border border-navy-200 dark:border-navy-700 p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-sky-100 dark:bg-sky-900/30 rounded-lg">
          <svg className="w-6 h-6 text-sky-600 dark:text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-navy-900 dark:text-white">Issues Near You</h3>
          <p className="text-sm text-navy-600 dark:text-navy-400">Within {radius} km radius</p>
        </div>
      </div>

      {/* Radius Selector */}
      <div className="mb-6 p-4 bg-sky-50 dark:bg-sky-900/20 rounded-xl border border-sky-200 dark:border-sky-800">
        <label className="block text-sm font-semibold text-navy-900 dark:text-white mb-3">
          Search Radius: {radius} km
        </label>
        <input
          type="range"
          min="0.5"
          max="5"
          step="0.5"
          value={radius}
          onChange={(e) => setRadius(parseFloat(e.target.value))}
          className="w-full h-2 bg-navy-200 dark:bg-navy-700 rounded-lg appearance-none cursor-pointer accent-royal-600"
        />
        <div className="flex justify-between text-xs text-navy-500 dark:text-navy-400 mt-2">
          <span>0.5 km</span>
          <span>5 km</span>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="relative mb-6 h-64 bg-gradient-to-br from-sky-100 to-royal-100 dark:from-sky-900/20 dark:to-royal-900/20 rounded-xl border-2 border-dashed border-sky-300 dark:border-sky-700 flex items-center justify-center overflow-hidden">
        {/* Grid background */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-8 grid-rows-8 h-full">
            {[...Array(64)].map((_, i) => (
              <div key={i} className="border border-navy-400"></div>
            ))}
          </div>
        </div>

        {/* Center marker (You are here) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <span className="absolute inline-flex h-full w-full rounded-full bg-royal-400 opacity-75 animate-ping"></span>
            <div className="relative flex items-center justify-center w-12 h-12 bg-royal-600 rounded-full shadow-lg text-white text-2xl">
              📍
            </div>
          </div>
          <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            <span className="px-2 py-1 bg-royal-600 text-white text-xs font-bold rounded">You</span>
          </div>
        </div>

        {/* Issue markers */}
        <div className="absolute top-1/4 left-1/3 w-8 h-8 bg-danger-500 rounded-full shadow-lg animate-bounce text-center leading-8 text-white font-bold cursor-pointer hover:scale-110 transition-transform" title="High priority issue">
          !
        </div>
        <div className="absolute top-1/3 right-1/4 w-8 h-8 bg-warning-500 rounded-full shadow-lg text-center leading-8 text-white font-bold cursor-pointer hover:scale-110 transition-transform" title="Medium priority issue">
          2
        </div>
        <div className="absolute bottom-1/3 left-1/4 w-8 h-8 bg-sky-500 rounded-full shadow-lg text-center leading-8 text-white font-bold cursor-pointer hover:scale-110 transition-transform" title="Low priority issue">
          3
        </div>

        {/* Map overlay text */}
        <div className="absolute bottom-4 right-4 px-3 py-2 bg-white/90 dark:bg-navy-900/90 backdrop-blur-sm rounded-lg shadow-lg">
          <p className="text-xs font-semibold text-navy-900 dark:text-white">🗺️ Interactive Map View</p>
          <p className="text-xs text-navy-600 dark:text-navy-400">Click markers for details</p>
        </div>
      </div>

      {/* Issues List */}
      <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
        {issues.map((issue, index) => (
          <div
            key={issue.id}
            className="p-4 border-2 border-navy-200 dark:border-navy-700 rounded-xl hover:border-royal-400 dark:hover:border-royal-600 hover:shadow-md transition-all cursor-pointer animate-slide-up"
            style={{animationDelay: `${index * 0.05}s`}}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${getPriorityColor(issue.priority)}`}>
                    {issue.priority.toUpperCase()}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getStatusColor(issue.status)}`}>
                    {issue.status.replace('-', ' ').toUpperCase()}
                  </span>
                  <span className="text-xs text-navy-500 dark:text-navy-400">{issue.category}</span>
                </div>
                <h4 className="font-bold text-navy-900 dark:text-white mb-1">{issue.title}</h4>
                <div className="flex items-center gap-4 text-xs text-navy-600 dark:text-navy-400">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {issue.distance}
                  </span>
                  <span className="flex items-center gap-1">
                    👍 {issue.votes}
                  </span>
                </div>
              </div>
              <button className="p-2 hover:bg-navy-100 dark:hover:bg-navy-700 rounded-lg transition-colors">
                <svg className="w-5 h-5 text-royal-600 dark:text-royal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="mt-6 pt-6 border-t border-navy-200 dark:border-navy-700 flex gap-3">
        <button className="flex-1 py-3 px-4 bg-royal-600 hover:bg-royal-700 text-white font-semibold rounded-xl transition-all transform hover:scale-105">
          View Full Map
        </button>
        <button className="p-3 bg-sky-100 dark:bg-sky-900/30 hover:bg-sky-200 dark:hover:bg-sky-900/50 rounded-xl transition-colors">
          <svg className="w-6 h-6 text-sky-600 dark:text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>
    </div>
  )
}

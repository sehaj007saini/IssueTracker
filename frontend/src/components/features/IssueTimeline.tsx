import { useState } from 'react'

interface TimelineEvent {
  id: number
  type: 'report' | 'assigned' | 'progress' | 'resolved' | 'verified' | 'comment'
  title: string
  description: string
  timestamp: string
  user: string
  status: 'completed' | 'active' | 'pending'
}

export default function IssueTimeline() {
  const [events] = useState<TimelineEvent[]>([
    {
      id: 1,
      type: 'report',
      title: 'Issue Reported',
      description: 'Pothole reported on MG Road near City Mall',
      timestamp: '2 days ago',
      user: 'Rahul Kumar',
      status: 'completed'
    },
    {
      id: 2,
      type: 'assigned',
      title: 'Assigned to Officer',
      description: 'Assigned to Municipal Officer - Roads Department',
      timestamp: '1 day ago',
      user: 'System',
      status: 'completed'
    },
    {
      id: 3,
      type: 'progress',
      title: 'Work in Progress',
      description: 'Repair team dispatched to location',
      timestamp: '12 hours ago',
      user: 'Officer Priya Sharma',
      status: 'active'
    },
    {
      id: 4,
      type: 'resolved',
      title: 'Issue Resolved',
      description: 'Pothole filled with asphalt, road leveled',
      timestamp: 'Pending',
      user: 'Repair Team',
      status: 'pending'
    },
    {
      id: 5,
      type: 'verified',
      title: 'Citizen Verification',
      description: 'Waiting for reporter to verify completion',
      timestamp: 'Pending',
      user: 'Rahul Kumar',
      status: 'pending'
    }
  ])

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'report': return '📝'
      case 'assigned': return '👤'
      case 'progress': return '🔧'
      case 'resolved': return '✅'
      case 'verified': return '⭐'
      case 'comment': return '💬'
      default: return '📌'
    }
  }

  const getEventColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-success-500'
      case 'active': return 'bg-royal-500 animate-pulse'
      case 'pending': return 'bg-navy-300'
      default: return 'bg-navy-300'
    }
  }

  const getCardColor = (status: string) => {
    switch (status) {
      case 'completed': return 'border-success-200 dark:border-success-800 bg-success-50 dark:bg-success-900/10'
      case 'active': return 'border-royal-300 dark:border-royal-700 bg-royal-50 dark:bg-royal-900/20'
      case 'pending': return 'border-navy-200 dark:border-navy-700 bg-navy-50 dark:bg-navy-900/50 opacity-60'
      default: return 'border-navy-200 dark:border-navy-700'
    }
  }

  return (
    <div className="bg-white dark:bg-navy-800 rounded-xl shadow-lg border border-navy-200 dark:border-navy-700 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-royal-100 dark:bg-royal-900/30 rounded-lg">
          <svg className="w-6 h-6 text-royal-600 dark:text-royal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-navy-900 dark:text-white">Issue Timeline</h3>
      </div>

      <div className="relative">
        {/* Vertical Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-navy-200 dark:bg-navy-700"></div>

        {/* Timeline Events */}
        <div className="space-y-6">
          {events.map((event, index) => (
            <div key={event.id} className="relative pl-16 animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
              {/* Timeline Dot */}
              <div className={`absolute left-0 w-12 h-12 rounded-full ${getEventColor(event.status)} flex items-center justify-center text-2xl shadow-lg border-4 border-white dark:border-navy-800`}>
                {getEventIcon(event.type)}
              </div>

              {/* Event Card */}
              <div className={`border-2 rounded-xl p-4 transition-all hover:shadow-md ${getCardColor(event.status)}`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-bold text-navy-900 dark:text-white mb-1">
                      {event.title}
                    </h4>
                    <p className="text-sm text-navy-600 dark:text-navy-400">
                      {event.description}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    event.status === 'completed' ? 'bg-success-500 text-white' :
                    event.status === 'active' ? 'bg-royal-500 text-white animate-pulse' :
                    'bg-navy-300 dark:bg-navy-700 text-navy-700 dark:text-navy-300'
                  }`}>
                    {event.status.toUpperCase()}
                  </span>
                </div>

                <div className="flex items-center gap-4 mt-3 text-xs text-navy-500 dark:text-navy-400">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    {event.user}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {event.timestamp}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Comment Button */}
      <div className="mt-6 pt-6 border-t border-navy-200 dark:border-navy-700">
        <button className="w-full py-3 px-4 bg-royal-600 hover:bg-royal-700 text-white font-semibold rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Update / Comment
        </button>
      </div>
    </div>
  )
}

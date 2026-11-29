import React, { useState, useEffect } from 'react';
import { 
  BellIcon,
  CheckIcon,
  XMarkIcon,
  FunnelIcon,
  Cog6ToothIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

interface Notification {
  id: string;
  type: 'status' | 'comment' | 'upvote' | 'resolution' | 'emergency' | 'achievement';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
  actionUrl?: string;
  metadata?: {
    issueId?: string;
    userId?: string;
    badgeName?: string;
  };
}

type FilterType = 'all' | 'unread' | 'status' | 'comment' | 'emergency' | 'achievement';

const SmartNotificationCenter: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [showSettings, setShowSettings] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Mock notifications - Replace with actual API/WebSocket
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'emergency',
        title: '🚨 Emergency Alert',
        message: 'Critical issue reported in your area: Major road blockage at MG Road',
        timestamp: new Date(Date.now() - 300000),
        read: false,
        priority: 'high',
        actionUrl: '/issues/123',
        metadata: { issueId: '123' }
      },
      {
        id: '2',
        type: 'resolution',
        title: '✅ Issue Resolved',
        message: 'Your reported pothole issue has been successfully resolved by Public Works Dept.',
        timestamp: new Date(Date.now() - 3600000),
        read: false,
        priority: 'medium',
        actionUrl: '/issues/456',
        metadata: { issueId: '456' }
      },
      {
        id: '3',
        type: 'achievement',
        title: '🏆 Badge Unlocked!',
        message: 'Congratulations! You\'ve earned the "Community Hero" badge for 100 upvotes.',
        timestamp: new Date(Date.now() - 7200000),
        read: false,
        priority: 'medium',
        metadata: { badgeName: 'Community Hero' }
      },
      {
        id: '4',
        type: 'comment',
        title: '💬 New Comment',
        message: 'Rajesh Kumar commented on your issue: "I\'ve noticed this problem too."',
        timestamp: new Date(Date.now() - 10800000),
        read: true,
        priority: 'low',
        actionUrl: '/issues/789',
        metadata: { issueId: '789', userId: 'user123' }
      },
      {
        id: '5',
        type: 'upvote',
        title: '👍 Issue Gaining Support',
        message: 'Your issue has received 50 upvotes! It\'s now trending in your area.',
        timestamp: new Date(Date.now() - 14400000),
        read: true,
        priority: 'low',
        actionUrl: '/issues/789',
        metadata: { issueId: '789' }
      },
      {
        id: '6',
        type: 'status',
        title: '🔄 Status Update',
        message: 'Your issue status changed from "Under Review" to "In Progress"',
        timestamp: new Date(Date.now() - 18000000),
        read: true,
        priority: 'medium',
        actionUrl: '/issues/234',
        metadata: { issueId: '234' }
      }
    ];

    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications.filter(n => !n.read).length);
  }, []);

  const getFilteredNotifications = () => {
    let filtered = notifications;
    
    if (filter === 'unread') {
      filtered = notifications.filter(n => !n.read);
    } else if (filter !== 'all') {
      filtered = notifications.filter(n => n.type === filter);
    }
    
    return filtered;
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const deleteNotification = (id: string) => {
    const notification = notifications.find(n => n.id === id);
    if (notification && !notification.read) {
      setUnreadCount(prev => Math.max(0, prev - 1));
    }
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'emergency':
        return '🚨';
      case 'resolution':
        return '✅';
      case 'achievement':
        return '🏆';
      case 'comment':
        return '💬';
      case 'upvote':
        return '👍';
      case 'status':
        return '🔄';
      default:
        return '📢';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-4 border-red-500 bg-red-50 dark:bg-red-900/10';
      case 'medium':
        return 'border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/10';
      default:
        return 'border-l-4 border-gray-300 dark:border-gray-700';
    }
  };

  const getTimeAgo = (timestamp: Date) => {
    const seconds = Math.floor((new Date().getTime() - timestamp.getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const filteredNotifications = getFilteredNotifications();

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg max-w-2xl mx-auto">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <BellIcon className="w-6 h-6 text-royal-600 dark:text-royal-400" />
              {unreadCount > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-white">{unreadCount}</span>
                </div>
              )}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-navy-900 dark:text-white">
                Smart Notifications
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                AI-prioritized updates and alerts
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="px-3 py-1.5 text-xs font-medium text-royal-600 dark:text-royal-400 hover:bg-royal-50 dark:hover:bg-royal-900/20 rounded-lg transition-colors"
              >
                Mark all read
              </button>
            )}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <Cog6ToothIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {[
            { value: 'all', label: 'All', icon: '📋' },
            { value: 'unread', label: 'Unread', icon: '🔴' },
            { value: 'emergency', label: 'Emergency', icon: '🚨' },
            { value: 'status', label: 'Status', icon: '🔄' },
            { value: 'comment', label: 'Comments', icon: '💬' },
            { value: 'achievement', label: 'Achievements', icon: '🏆' }
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value as FilterType)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                filter === f.value
                  ? 'bg-royal-600 text-white'
                  : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
              }`}
            >
              <span>{f.icon}</span>
              <span>{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="p-4 bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-gray-700">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
            Notification Preferences
          </h4>
          <div className="space-y-2">
            {[
              { label: 'Status updates', enabled: true },
              { label: 'Comments and replies', enabled: true },
              { label: 'Emergency alerts', enabled: true },
              { label: 'Achievement badges', enabled: true },
              { label: 'Weekly digest', enabled: false }
            ].map((pref, index) => (
              <label key={index} className="flex items-center justify-between p-2 hover:bg-white dark:hover:bg-slate-800 rounded-lg cursor-pointer">
                <span className="text-sm text-gray-700 dark:text-gray-300">{pref.label}</span>
                <input
                  type="checkbox"
                  defaultChecked={pref.enabled}
                  className="w-4 h-4 text-royal-600 rounded focus:ring-royal-500"
                />
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Notifications List */}
      <div className="max-h-[500px] overflow-y-auto">
        {filteredNotifications.length === 0 ? (
          <div className="p-12 text-center">
            <BellIcon className="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-3" />
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              No notifications
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
              You're all caught up!
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors ${
                  !notification.read ? getPriorityColor(notification.priority) : ''
                }`}
              >
                <div className="flex gap-3">
                  {/* Icon */}
                  <div className="flex-shrink-0 text-2xl">
                    {getNotificationIcon(notification.type)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className={`text-sm font-semibold ${
                        !notification.read 
                          ? 'text-navy-900 dark:text-white' 
                          : 'text-gray-700 dark:text-gray-300'
                      }`}>
                        {notification.title}
                      </h4>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-royal-600 rounded-full flex-shrink-0 mt-1"></div>
                      )}
                    </div>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {notification.message}
                    </p>

                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-xs text-gray-500 dark:text-gray-500">
                        {getTimeAgo(notification.timestamp)}
                      </span>
                      
                      {notification.priority === 'high' && (
                        <span className="px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs font-medium rounded-full">
                          Urgent
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mt-3">
                      {notification.actionUrl && (
                        <button className="px-3 py-1 text-xs font-medium text-royal-600 dark:text-royal-400 hover:bg-royal-50 dark:hover:bg-royal-900/20 rounded-lg transition-colors">
                          View Details
                        </button>
                      )}
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="p-1 hover:bg-gray-200 dark:hover:bg-slate-600 rounded transition-colors"
                          title="Mark as read"
                        >
                          <CheckIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-slate-600 rounded transition-colors"
                        title="Delete"
                      >
                        <XMarkIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AI Insight */}
      <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-t border-gray-200 dark:border-gray-700 rounded-b-xl">
        <div className="flex gap-2">
          <SparklesIcon className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-gray-900 dark:text-white">
              AI-Powered Prioritization
            </p>
            <p className="text-xs text-gray-700 dark:text-gray-300 mt-1">
              Notifications are intelligently prioritized based on urgency, relevance, and your engagement patterns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartNotificationCenter;

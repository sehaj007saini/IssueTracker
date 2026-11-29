import React, { useState, useEffect } from 'react';
import { 
  UserGroupIcon, 
  ChatBubbleBottomCenterTextIcon,
  HandThumbUpIcon,
  EyeIcon,
  ClockIcon,
  CheckBadgeIcon
} from '@heroicons/react/24/outline';

interface Collaborator {
  id: string;
  name: string;
  avatar: string;
  role: 'citizen' | 'officer' | 'admin';
  status: 'online' | 'offline';
  lastActive: string;
}

interface Activity {
  id: string;
  user: string;
  action: string;
  timestamp: Date;
  details?: string;
}

interface CollaborativeIssueBoardProps {
  issueId: string;
}

const CollaborativeIssueBoard: React.FC<CollaborativeIssueBoardProps> = ({ issueId }) => {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [liveViewers, setLiveViewers] = useState(0);
  const [showAllCollaborators, setShowAllCollaborators] = useState(false);

  useEffect(() => {
    // Mock data - Replace with WebSocket connection
    const mockCollaborators: Collaborator[] = [
      {
        id: '1',
        name: 'Rajesh Kumar',
        avatar: 'https://ui-avatars.com/api/?name=Rajesh+Kumar&background=2563EB&color=fff',
        role: 'officer',
        status: 'online',
        lastActive: 'Active now'
      },
      {
        id: '2',
        name: 'Priya Sharma',
        avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=0EA5E9&color=fff',
        role: 'citizen',
        status: 'online',
        lastActive: 'Active now'
      },
      {
        id: '3',
        name: 'Admin Team',
        avatar: 'https://ui-avatars.com/api/?name=Admin&background=16A34A&color=fff',
        role: 'admin',
        status: 'online',
        lastActive: 'Active 5m ago'
      },
      {
        id: '4',
        name: 'Amit Patel',
        avatar: 'https://ui-avatars.com/api/?name=Amit+Patel&background=F59E0B&color=fff',
        role: 'citizen',
        status: 'offline',
        lastActive: '2 hours ago'
      }
    ];

    const mockActivities: Activity[] = [
      {
        id: '1',
        user: 'Rajesh Kumar',
        action: 'assigned',
        timestamp: new Date(Date.now() - 300000),
        details: 'to Public Works Department'
      },
      {
        id: '2',
        user: 'Priya Sharma',
        action: 'commented',
        timestamp: new Date(Date.now() - 600000),
        details: 'This needs urgent attention'
      },
      {
        id: '3',
        user: 'Admin Team',
        action: 'verified',
        timestamp: new Date(Date.now() - 900000)
      },
      {
        id: '4',
        user: 'Amit Patel',
        action: 'upvoted',
        timestamp: new Date(Date.now() - 1200000)
      }
    ];

    setCollaborators(mockCollaborators);
    setActivities(mockActivities);
    setLiveViewers(Math.floor(Math.random() * 10) + 3);

    // Simulate live updates
    const interval = setInterval(() => {
      setLiveViewers(prev => Math.max(1, prev + (Math.random() > 0.5 ? 1 : -1)));
    }, 10000);

    return () => clearInterval(interval);
  }, [issueId]);

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'commented':
        return <ChatBubbleBottomCenterTextIcon className="w-4 h-4 text-blue-600" />;
      case 'upvoted':
        return <HandThumbUpIcon className="w-4 h-4 text-green-600" />;
      case 'verified':
        return <CheckBadgeIcon className="w-4 h-4 text-purple-600" />;
      default:
        return <ClockIcon className="w-4 h-4 text-gray-600" />;
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'officer':
        return 'bg-royal-100 text-royal-700 dark:bg-royal-900/30 dark:text-royal-300';
      case 'admin':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const getTimeAgo = (timestamp: Date) => {
    const seconds = Math.floor((new Date().getTime() - timestamp.getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const onlineCollaborators = collaborators.filter(c => c.status === 'online');
  const displayCollaborators = showAllCollaborators ? collaborators : collaborators.slice(0, 3);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserGroupIcon className="w-6 h-6 text-royal-600 dark:text-royal-400" />
            <h3 className="text-lg font-semibold text-navy-900 dark:text-white">
              Collaboration Hub
            </h3>
          </div>
          
          {/* Live Viewers */}
          <div className="flex items-center gap-2 px-3 py-1 bg-red-50 dark:bg-red-900/20 rounded-full">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
            <EyeIcon className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span className="text-sm font-medium text-red-700 dark:text-red-300">
              {liveViewers} viewing
            </span>
          </div>
        </div>
      </div>

      {/* Collaborators */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
            Active Collaborators ({onlineCollaborators.length} online)
          </h4>
          {collaborators.length > 3 && (
            <button
              onClick={() => setShowAllCollaborators(!showAllCollaborators)}
              className="text-xs text-royal-600 dark:text-royal-400 hover:underline"
            >
              {showAllCollaborators ? 'Show less' : `+${collaborators.length - 3} more`}
            </button>
          )}
        </div>

        <div className="space-y-2">
          {displayCollaborators.map((collab) => (
            <div
              key={collab.id}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
            >
              {/* Avatar with Status */}
              <div className="relative">
                <img
                  src={collab.avatar}
                  alt={collab.name}
                  className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-700"
                />
                {collab.status === 'online' && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-700 rounded-full"></div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm text-gray-900 dark:text-white truncate">
                    {collab.name}
                  </p>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getRoleBadge(collab.role)}`}>
                    {collab.role}
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {collab.lastActive}
                </p>
              </div>

              {/* Action Button */}
              {collab.status === 'online' && (
                <button className="px-3 py-1 text-xs font-medium text-royal-600 dark:text-royal-400 hover:bg-royal-50 dark:hover:bg-royal-900/20 rounded-lg transition-colors">
                  Chat
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Activity Feed */}
      <div className="p-4">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
          Recent Activity
        </h4>

        <div className="space-y-3">
          {activities.map((activity) => (
            <div key={activity.id} className="flex gap-3">
              {/* Timeline Dot */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-slate-700 flex items-center justify-center">
                  {getActionIcon(activity.action)}
                </div>
                {activity.id !== activities[activities.length - 1].id && (
                  <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700 mt-1"></div>
                )}
              </div>

              {/* Activity Content */}
              <div className="flex-1 pb-3">
                <p className="text-sm text-gray-900 dark:text-white">
                  <span className="font-semibold">{activity.user}</span>
                  {' '}
                  <span className="text-gray-600 dark:text-gray-400">{activity.action}</span>
                  {activity.details && (
                    <span className="text-gray-600 dark:text-gray-400"> {activity.details}</span>
                  )}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  {getTimeAgo(activity.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Footer */}
      <div className="px-4 py-3 bg-gray-50 dark:bg-slate-900 rounded-b-xl">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-500">Collaborators</p>
            <p className="text-lg font-bold text-navy-900 dark:text-white">
              {collaborators.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-500">Activities</p>
            <p className="text-lg font-bold text-navy-900 dark:text-white">
              {activities.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-500">Total Views</p>
            <p className="text-lg font-bold text-navy-900 dark:text-white">
              {Math.floor(Math.random() * 100) + 50}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollaborativeIssueBoard;

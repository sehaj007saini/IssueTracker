import React, { useState, useEffect } from 'react';
import { 
  WifiIcon, 
  CloudArrowUpIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon 
} from '@heroicons/react/24/outline';

interface OfflineQueueItem {
  id: string;
  type: 'issue' | 'comment' | 'vote';
  data: any;
  timestamp: number;
}

const OfflineMode: React.FC = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [queuedItems, setQueuedItems] = useState<OfflineQueueItem[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    // Load queued items from localStorage
    loadQueuedItems();

    // Listen for online/offline events
    const handleOnline = () => {
      setIsOnline(true);
      syncQueuedItems();
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const loadQueuedItems = () => {
    try {
      const stored = localStorage.getItem('offline_queue');
      if (stored) {
        setQueuedItems(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Error loading offline queue:', err);
    }
  };

  const saveQueuedItems = (items: OfflineQueueItem[]) => {
    try {
      localStorage.setItem('offline_queue', JSON.stringify(items));
      setQueuedItems(items);
    } catch (err) {
      console.error('Error saving offline queue:', err);
    }
  };

  const addToQueue = (item: Omit<OfflineQueueItem, 'id' | 'timestamp'>) => {
    const newItem: OfflineQueueItem = {
      ...item,
      id: Date.now().toString(),
      timestamp: Date.now()
    };
    
    const updated = [...queuedItems, newItem];
    saveQueuedItems(updated);
  };

  const syncQueuedItems = async () => {
    if (queuedItems.length === 0 || syncing) return;

    setSyncing(true);
    setSyncStatus('idle');

    try {
      const results = await Promise.allSettled(
        queuedItems.map(item => syncItem(item))
      );

      const successful = results.filter(r => r.status === 'fulfilled').length;
      const failed = results.filter(r => r.status === 'rejected').length;

      if (failed === 0) {
        // All synced successfully
        saveQueuedItems([]);
        setSyncStatus('success');
      } else {
        // Some failed, keep failed items in queue
        const failedItems = queuedItems.filter((_, index) => 
          results[index].status === 'rejected'
        );
        saveQueuedItems(failedItems);
        setSyncStatus('error');
      }
    } catch (err) {
      console.error('Sync error:', err);
      setSyncStatus('error');
    } finally {
      setSyncing(false);
      setTimeout(() => setSyncStatus('idle'), 3000);
    }
  };

  const syncItem = async (item: OfflineQueueItem) => {
    // Simulate API calls - replace with actual API endpoints
    switch (item.type) {
      case 'issue':
        return fetch('/api/issues/report', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item.data)
        });
      case 'comment':
        return fetch(`/api/issues/${item.data.issueId}/comments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item.data)
        });
      case 'vote':
        return fetch(`/api/issues/${item.data.issueId}/vote`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item.data)
        });
      default:
        throw new Error('Unknown item type');
    }
  };

  const clearQueue = () => {
    saveQueuedItems([]);
  };

  // Expose addToQueue globally for other components to use
  useEffect(() => {
    (window as any).addToOfflineQueue = addToQueue;
    return () => {
      delete (window as any).addToOfflineQueue;
    };
  }, [queuedItems]);

  if (isOnline && queuedItems.length === 0) {
    return null; // Don't show anything when online and queue is empty
  }

  return (
    <div className="fixed bottom-20 right-4 z-40 max-w-sm">
      {/* Offline Indicator */}
      {!isOnline && (
        <div className="bg-orange-600 text-white rounded-xl shadow-2xl p-4 mb-2 animate-slide-in">
          <div className="flex items-center gap-3">
            <ExclamationTriangleIcon className="w-6 h-6 flex-shrink-0" />
            <div>
              <p className="font-semibold">You're Offline</p>
              <p className="text-sm text-orange-100 mt-0.5">
                Your actions will be saved and synced when you're back online
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Queued Items */}
      {queuedItems.length > 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-4 border-2 border-orange-500">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <CloudArrowUpIcon className="w-5 h-5 text-orange-600" />
              <h4 className="font-semibold text-navy-900 dark:text-white">
                Pending Sync ({queuedItems.length})
              </h4>
            </div>
            {isOnline && !syncing && (
              <button
                onClick={clearQueue}
                className="text-xs text-gray-500 hover:text-red-600 transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          {/* Queue List */}
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {queuedItems.map(item => (
              <div
                key={item.id}
                className="flex items-center gap-2 text-sm bg-gray-50 dark:bg-slate-700 rounded-lg p-2"
              >
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                <span className="flex-1 text-gray-700 dark:text-gray-300">
                  {item.type === 'issue' && '📝 New Issue Report'}
                  {item.type === 'comment' && '💬 Comment'}
                  {item.type === 'vote' && '👍 Upvote'}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(item.timestamp).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>

          {/* Sync Button */}
          {isOnline && (
            <button
              onClick={syncQueuedItems}
              disabled={syncing}
              className={`w-full mt-3 px-4 py-2 rounded-lg font-medium transition-all ${
                syncing
                  ? 'bg-gray-300 dark:bg-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-royal-600 to-sky-600 text-white hover:scale-105'
              }`}
            >
              {syncing ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Syncing...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <CloudArrowUpIcon className="w-5 h-5" />
                  Sync Now
                </span>
              )}
            </button>
          )}

          {/* Sync Status */}
          {syncStatus === 'success' && (
            <div className="flex items-center gap-2 mt-2 text-green-600 text-sm font-medium">
              <CheckCircleIcon className="w-5 h-5" />
              <span>All items synced successfully!</span>
            </div>
          )}
          {syncStatus === 'error' && (
            <div className="flex items-center gap-2 mt-2 text-red-600 text-sm font-medium">
              <ExclamationTriangleIcon className="w-5 h-5" />
              <span>Some items failed to sync</span>
            </div>
          )}
        </div>
      )}

      {/* Connection Restored */}
      {isOnline && queuedItems.length === 0 && syncStatus === 'success' && (
        <div className="bg-green-600 text-white rounded-xl shadow-2xl p-4 animate-slide-in">
          <div className="flex items-center gap-3">
            <WifiIcon className="w-6 h-6" />
            <div>
              <p className="font-semibold">Back Online!</p>
              <p className="text-sm text-green-100 mt-0.5">
                All your changes have been synced
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OfflineMode;

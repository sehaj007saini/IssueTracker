import React, { useState, useEffect } from 'react';
import { BellIcon, CheckCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface PushNotificationsProps {
  userId?: string;
}

const PushNotifications: React.FC<PushNotificationsProps> = ({ userId }) => {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
      checkSubscription();
    }
  }, []);

  const checkSubscription = async () => {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      try {
        const registration = await navigator.serviceWorker.ready;
        const subscription = await registration.pushManager.getSubscription();
        setIsSubscribed(!!subscription);
      } catch (err) {
        console.error('Error checking subscription:', err);
      }
    }
  };

  const requestPermission = async () => {
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      
      if (result === 'granted') {
        await subscribeToPush();
        // Show test notification
        new Notification('Notifications Enabled! 🎉', {
          body: 'You will now receive updates about your reported issues.',
          icon: '/logo.png',
          badge: '/badge.png'
        });
      }
    } catch (err) {
      console.error('Error requesting permission:', err);
    }
  };

  const subscribeToPush = async () => {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      try {
        const registration = await navigator.serviceWorker.ready;
        
        // This is a placeholder - you would use your actual VAPID public key
        const subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(
            'YOUR_VAPID_PUBLIC_KEY_HERE' // Replace with actual key
          )
        });

        // Send subscription to backend
        await fetch('/api/notifications/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId,
            subscription
          })
        });

        setIsSubscribed(true);
        setShowPrompt(false);
      } catch (err) {
        console.error('Error subscribing to push:', err);
      }
    }
  };

  const unsubscribe = async () => {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      try {
        const registration = await navigator.serviceWorker.ready;
        const subscription = await registration.pushManager.getSubscription();
        
        if (subscription) {
          await subscription.unsubscribe();
          
          // Notify backend
          await fetch('/api/notifications/unsubscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId })
          });

          setIsSubscribed(false);
        }
      } catch (err) {
        console.error('Error unsubscribing:', err);
      }
    }
  };

  const urlBase64ToUint8Array = (base64String: string) => {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/\-/g, '+')
      .replace(/_/g, '/');

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  };

  if (!('Notification' in window)) {
    return null;
  }

  if (permission === 'denied') {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
        <div className="flex gap-3">
          <XMarkIcon className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-red-900 dark:text-red-100">
              Notifications Blocked
            </h4>
            <p className="text-sm text-red-700 dark:text-red-300 mt-1">
              You've blocked notifications. To enable them, update your browser settings.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
      <div className="flex items-start justify-between">
        <div className="flex gap-3">
          <div className="p-3 bg-royal-100 dark:bg-royal-900/30 rounded-xl">
            <BellIcon className="w-6 h-6 text-royal-600 dark:text-royal-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-navy-900 dark:text-white">
              Push Notifications
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Get real-time updates about your issues and community activity
            </p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mt-4 space-y-2">
        <div className="flex items-start gap-2 text-sm">
          <CheckCircleIcon className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <span className="text-gray-700 dark:text-gray-300">
            Status updates on your reported issues
          </span>
        </div>
        <div className="flex items-start gap-2 text-sm">
          <CheckCircleIcon className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <span className="text-gray-700 dark:text-gray-300">
            Comments and replies notifications
          </span>
        </div>
        <div className="flex items-start gap-2 text-sm">
          <CheckCircleIcon className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <span className="text-gray-700 dark:text-gray-300">
            Nearby emergency alerts
          </span>
        </div>
        <div className="flex items-start gap-2 text-sm">
          <CheckCircleIcon className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <span className="text-gray-700 dark:text-gray-300">
            Achievement and badge unlocks
          </span>
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-6">
        {isSubscribed ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-medium">
              <CheckCircleIcon className="w-5 h-5" />
              <span>Notifications are enabled</span>
            </div>
            <button
              onClick={unsubscribe}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
            >
              Disable Notifications
            </button>
          </div>
        ) : (
          <button
            onClick={requestPermission}
            className="w-full px-6 py-3 bg-gradient-to-r from-royal-600 to-sky-600 text-white rounded-xl font-medium hover:scale-105 transition-transform shadow-lg"
          >
            Enable Notifications
          </button>
        )}
      </div>

      {/* Browser Support Note */}
      <p className="text-xs text-gray-500 dark:text-gray-500 mt-4 text-center">
        Supported on Chrome, Firefox, Edge, and Safari 16+
      </p>
    </div>
  );
};

export default PushNotifications;

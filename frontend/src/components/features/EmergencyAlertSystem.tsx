import React, { useState } from 'react';

interface Alert {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  location: string;
  timestamp: string;
  affectedAreas: string[];
  instructions: string[];
  status: 'active' | 'resolved';
}

const EmergencyAlertSystem: React.FC = () => {
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);

  // Mock alerts
  const alerts: Alert[] = [
    {
      id: '1',
      severity: 'critical',
      title: '🚨 Flash Flood Warning',
      description: 'Heavy rainfall has caused severe flooding in low-lying areas. Immediate evacuation recommended.',
      location: 'Ward 12, Sector 5',
      timestamp: '10 minutes ago',
      affectedAreas: ['Ward 12', 'Ward 13', 'Sector 5', 'Sector 6'],
      instructions: [
        'Move to higher ground immediately',
        'Avoid driving through flooded roads',
        'Keep emergency supplies ready',
        'Stay tuned to official updates',
      ],
      status: 'active',
    },
    {
      id: '2',
      severity: 'high',
      title: '⚠️ Power Outage Alert',
      description: 'Major power outage affecting multiple sectors. Restoration work in progress.',
      location: 'Sectors 8-12',
      timestamp: '25 minutes ago',
      affectedAreas: ['Sector 8', 'Sector 9', 'Sector 10', 'Sector 11', 'Sector 12'],
      instructions: [
        'Use emergency lighting',
        'Unplug sensitive electronics',
        'Conserve battery power',
        'Expected restoration: 2-3 hours',
      ],
      status: 'active',
    },
    {
      id: '3',
      severity: 'medium',
      title: '🚧 Road Closure Notice',
      description: 'Main highway closed due to emergency repairs. Alternative routes available.',
      location: 'Highway 44, KM 15',
      timestamp: '1 hour ago',
      affectedAreas: ['Highway 44', 'Service Road A', 'Service Road B'],
      instructions: [
        'Use bypass route via Service Road A',
        'Expect 20-30 minute delays',
        'Follow traffic police instructions',
        'Closure until 6:00 PM',
      ],
      status: 'active',
    },
    {
      id: '4',
      severity: 'low',
      title: 'ℹ️ Scheduled Maintenance',
      description: 'Water supply will be temporarily interrupted for maintenance work.',
      location: 'Ward 5',
      timestamp: '2 hours ago',
      affectedAreas: ['Ward 5'],
      instructions: [
        'Store sufficient water for 6 hours',
        'Maintenance time: 2:00 AM - 8:00 AM tomorrow',
        'Normal service will resume automatically',
      ],
      status: 'active',
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-600 text-white border-red-700';
      case 'high':
        return 'bg-orange-600 text-white border-orange-700';
      case 'medium':
        return 'bg-yellow-600 text-white border-yellow-700';
      case 'low':
        return 'bg-blue-600 text-white border-blue-700';
      default:
        return 'bg-gray-600 text-white border-gray-700';
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const filteredAlerts =
    selectedSeverity === 'all'
      ? alerts
      : alerts.filter((alert) => alert.severity === selectedSeverity);

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-50 to-sky-50 dark:from-navy-950 dark:to-navy-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-navy-900 dark:text-white mb-2">
                🚨 Emergency Alert System
              </h1>
              <p className="text-navy-600 dark:text-navy-300">
                Real-time emergency notifications and safety alerts
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-3 rounded-xl transition-all ${
                  soundEnabled
                    ? 'bg-royal-600 text-white'
                    : 'bg-white dark:bg-navy-800 text-navy-600 dark:text-navy-300'
                }`}
              >
                {soundEnabled ? '🔔' : '🔕'}
              </button>
              <button
                onClick={() => setPushEnabled(!pushEnabled)}
                className={`p-3 rounded-xl transition-all ${
                  pushEnabled
                    ? 'bg-royal-600 text-white'
                    : 'bg-white dark:bg-navy-800 text-navy-600 dark:text-navy-300'
                }`}
              >
                {pushEnabled ? '📲' : '📵'}
              </button>
            </div>
          </div>
        </div>

        {/* Active Alerts Banner */}
        {alerts.some((a) => a.severity === 'critical') && (
          <div className="bg-red-600 text-white rounded-xl p-4 mb-6 shadow-lg animate-pulse">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🚨</span>
              <div className="flex-1">
                <div className="font-bold text-lg">CRITICAL ALERT ACTIVE</div>
                <div className="text-sm opacity-90">
                  {alerts.filter((a) => a.severity === 'critical').length} critical alert(s) require
                  immediate attention
                </div>
              </div>
              <button className="px-4 py-2 bg-white text-red-600 rounded-lg font-semibold hover:bg-red-50">
                View All
              </button>
            </div>
          </div>
        )}

        {/* Severity Filter */}
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {['all', 'critical', 'high', 'medium', 'low'].map((severity) => (
            <button
              key={severity}
              onClick={() => setSelectedSeverity(severity)}
              className={`px-6 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                selectedSeverity === severity
                  ? 'bg-royal-600 text-white shadow-lg'
                  : 'bg-white dark:bg-navy-800 text-navy-700 dark:text-navy-300 hover:bg-royal-50 dark:hover:bg-navy-700'
              }`}
            >
              {severity.charAt(0).toUpperCase() + severity.slice(1)}
              {severity !== 'all' && (
                <span className="ml-2 text-xs opacity-75">
                  ({alerts.filter((a) => a.severity === severity).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Alert Cards */}
        <div className="space-y-6">
          {filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-white dark:bg-navy-800 rounded-xl shadow-lg overflow-hidden border-l-8 ${
                alert.severity === 'critical'
                  ? 'border-red-600'
                  : alert.severity === 'high'
                  ? 'border-orange-600'
                  : alert.severity === 'medium'
                  ? 'border-yellow-600'
                  : 'border-blue-600'
              }`}
            >
              <div className="p-6">
                {/* Alert Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${getSeverityBadge(
                          alert.severity
                        )}`}
                      >
                        {alert.severity}
                      </span>
                      <span className="text-sm text-navy-500 dark:text-navy-400">
                        {alert.timestamp}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-2">
                      {alert.title}
                    </h3>
                    <p className="text-navy-700 dark:text-navy-300 mb-3">{alert.description}</p>
                    <div className="flex items-center text-navy-600 dark:text-navy-400">
                      <span className="mr-2">📍</span>
                      <span>{alert.location}</span>
                    </div>
                  </div>
                </div>

                {/* Affected Areas */}
                <div className="mb-4">
                  <div className="text-sm font-semibold text-navy-700 dark:text-navy-300 mb-2">
                    Affected Areas:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {alert.affectedAreas.map((area, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-navy-100 dark:bg-navy-700 text-navy-700 dark:text-navy-300 rounded-lg text-sm"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Instructions */}
                <div className="bg-gradient-to-br from-sky-50 to-blue-50 dark:from-navy-900 dark:to-navy-800 rounded-xl p-4">
                  <div className="font-semibold text-navy-900 dark:text-white mb-3 flex items-center gap-2">
                    <span>📋</span>
                    <span>Safety Instructions:</span>
                  </div>
                  <ul className="space-y-2">
                    {alert.instructions.map((instruction, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-navy-700 dark:text-navy-300"
                      >
                        <span className="text-royal-600 mt-1">•</span>
                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-4">
                  <button className="flex-1 py-3 bg-royal-600 text-white rounded-xl font-semibold hover:bg-royal-700 transition-all">
                    📍 View on Map
                  </button>
                  <button className="flex-1 py-3 bg-white dark:bg-navy-700 text-navy-700 dark:text-navy-300 rounded-xl font-semibold hover:bg-navy-50 dark:hover:bg-navy-600 border-2 border-navy-200 dark:border-navy-600 transition-all">
                    📤 Share Alert
                  </button>
                  <button className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all">
                    ✓ I'm Safe
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Contacts */}
        <div className="mt-8 bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4">
            📞 Emergency Contacts
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { name: 'Police', number: '100', icon: '🚔' },
              { name: 'Fire', number: '101', icon: '🚒' },
              { name: 'Ambulance', number: '108', icon: '🚑' },
              { name: 'Disaster Mgmt', number: '1070', icon: '🆘' },
            ].map((contact) => (
              <div
                key={contact.number}
                className="text-center p-4 bg-gradient-to-br from-royal-50 to-sky-50 dark:from-navy-700 dark:to-navy-800 rounded-xl hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="text-4xl mb-2">{contact.icon}</div>
                <div className="font-bold text-navy-900 dark:text-white">{contact.name}</div>
                <div className="text-2xl font-bold text-royal-600 dark:text-royal-400">
                  {contact.number}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyAlertSystem;

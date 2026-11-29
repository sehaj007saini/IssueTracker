import React, { useState } from 'react';
import {
  CheckCircleIcon,
  XCircleIcon,
  ArrowPathIcon,
  UserGroupIcon,
  FunnelIcon,
  DocumentArrowDownIcon
} from '@heroicons/react/24/outline';

interface Issue {
  id: string;
  title: string;
  category: string;
  status: string;
  priority: string;
  createdAt: Date;
}

interface BulkActionsPanelProps {
  issues?: Issue[];
  onAction?: (action: string, issueIds: string[]) => void;
}

const BulkActionsPanel: React.FC<BulkActionsPanelProps> = ({ issues = [], onAction }) => {
  const [selectedIssues, setSelectedIssues] = useState<Set<string>>(new Set());
  const [bulkAction, setBulkAction] = useState<string>('');
  const [department, setDepartment] = useState<string>('');
  const [status, setStatus] = useState<string>('');

  const mockIssues: Issue[] = issues.length > 0 ? issues : [
    {
      id: '1',
      title: 'Pothole on MG Road',
      category: 'ROADS',
      status: 'PENDING',
      priority: 'HIGH',
      createdAt: new Date('2024-11-20')
    },
    {
      id: '2',
      title: 'Street light not working',
      category: 'ELECTRICITY',
      status: 'PENDING',
      priority: 'MEDIUM',
      createdAt: new Date('2024-11-21')
    },
    {
      id: '3',
      title: 'Water leakage',
      category: 'WATER',
      status: 'PENDING',
      priority: 'HIGH',
      createdAt: new Date('2024-11-22')
    },
    {
      id: '4',
      title: 'Garbage dump',
      category: 'SANITATION',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
      createdAt: new Date('2024-11-23')
    },
    {
      id: '5',
      title: 'Illegal parking',
      category: 'TRAFFIC',
      status: 'PENDING',
      priority: 'LOW',
      createdAt: new Date('2024-11-24')
    }
  ];

  const handleSelectAll = () => {
    if (selectedIssues.size === mockIssues.length) {
      setSelectedIssues(new Set());
    } else {
      setSelectedIssues(new Set(mockIssues.map(issue => issue.id)));
    }
  };

  const handleSelectIssue = (issueId: string) => {
    const newSelected = new Set(selectedIssues);
    if (newSelected.has(issueId)) {
      newSelected.delete(issueId);
    } else {
      newSelected.add(issueId);
    }
    setSelectedIssues(newSelected);
  };

  const handleBulkAction = () => {
    if (selectedIssues.size === 0 || !bulkAction) return;

    const issueIds = Array.from(selectedIssues);
    
    // Simulate API call
    console.log('Bulk Action:', {
      action: bulkAction,
      issueIds,
      department,
      status
    });

    if (onAction) {
      onAction(bulkAction, issueIds);
    }

    // Reset
    setSelectedIssues(new Set());
    setBulkAction('');
    setDepartment('');
    setStatus('');
  };

  const exportSelected = () => {
    const selectedData = mockIssues.filter(issue => selectedIssues.has(issue.id));
    const csv = [
      ['ID', 'Title', 'Category', 'Status', 'Priority', 'Created At'],
      ...selectedData.map(issue => [
        issue.id,
        issue.title,
        issue.category,
        issue.status,
        issue.priority,
        issue.createdAt.toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `issues-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'text-red-600 dark:text-red-400';
      case 'MEDIUM': return 'text-yellow-600 dark:text-yellow-400';
      case 'LOW': return 'text-green-600 dark:text-green-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200';
      case 'RESOLVED': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <UserGroupIcon className="w-6 h-6 text-royal-600 dark:text-royal-400" />
            <div>
              <h3 className="text-lg font-semibold text-navy-900 dark:text-white">
                Bulk Actions
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {selectedIssues.size} of {mockIssues.length} issues selected
              </p>
            </div>
          </div>

          <button
            onClick={handleSelectAll}
            className="px-4 py-2 text-sm font-medium text-royal-600 dark:text-royal-400 hover:bg-royal-50 dark:hover:bg-royal-900/20 rounded-lg transition-colors"
          >
            {selectedIssues.size === mockIssues.length ? 'Deselect All' : 'Select All'}
          </button>
        </div>
      </div>

      {/* Issues List */}
      <div className="p-4 max-h-96 overflow-y-auto">
        <div className="space-y-2">
          {mockIssues.map((issue) => (
            <div
              key={issue.id}
              onClick={() => handleSelectIssue(issue.id)}
              className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                selectedIssues.has(issue.id)
                  ? 'border-royal-600 bg-royal-50 dark:bg-royal-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-royal-300 dark:hover:border-royal-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={selectedIssues.has(issue.id)}
                  onChange={() => {}}
                  className="mt-1 w-4 h-4 text-royal-600 rounded"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h4 className="font-medium text-navy-900 dark:text-white">
                      {issue.title}
                    </h4>
                    <span className={`text-xs font-bold ${getPriorityColor(issue.priority)}`}>
                      {issue.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(issue.status)}`}>
                      {issue.status.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      {issue.category}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-500">
                      {issue.createdAt.toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedIssues.size > 0 && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-slate-900">
          <div className="space-y-3">
            {/* Action Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Action
              </label>
              <select
                value={bulkAction}
                onChange={(e) => setBulkAction(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
              >
                <option value="">Choose action...</option>
                <option value="assign">Assign to Department</option>
                <option value="status">Change Status</option>
                <option value="priority">Change Priority</option>
                <option value="merge">Merge Issues</option>
                <option value="delete">Delete Issues</option>
              </select>
            </div>

            {/* Department Selection */}
            {bulkAction === 'assign' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Department
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                >
                  <option value="">Select department...</option>
                  <option value="pwd">Public Works Department</option>
                  <option value="water">Water Supply Department</option>
                  <option value="electricity">Electricity Board</option>
                  <option value="sanitation">Sanitation Department</option>
                  <option value="traffic">Traffic Police</option>
                </select>
              </div>
            )}

            {/* Status Selection */}
            {bulkAction === 'status' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  New Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                >
                  <option value="">Select status...</option>
                  <option value="UNDER_REVIEW">Under Review</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="RESOLVED">Resolved</option>
                  <option value="CLOSED">Closed</option>
                </select>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleBulkAction}
                disabled={!bulkAction || (bulkAction === 'assign' && !department) || (bulkAction === 'status' && !status)}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-royal-600 to-sky-600 text-white rounded-lg font-medium hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <CheckCircleIcon className="w-5 h-5 inline-block mr-2" />
                Apply to {selectedIssues.size} Issues
              </button>

              <button
                onClick={exportSelected}
                className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                <DocumentArrowDownIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stats Footer */}
      <div className="px-4 py-3 bg-gray-50 dark:bg-slate-900 rounded-b-xl border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            Total Issues: {mockIssues.length}
          </span>
          <span className="text-gray-600 dark:text-gray-400">
            Pending: {mockIssues.filter(i => i.status === 'PENDING').length}
          </span>
          <span className="text-gray-600 dark:text-gray-400">
            In Progress: {mockIssues.filter(i => i.status === 'IN_PROGRESS').length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BulkActionsPanel;

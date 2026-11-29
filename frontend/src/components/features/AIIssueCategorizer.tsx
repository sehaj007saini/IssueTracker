import React, { useState } from 'react';
import { SparklesIcon, PhotoIcon, CheckCircleIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

interface CategorySuggestion {
  category: string;
  confidence: number;
  subcategory?: string;
  priority: 'low' | 'medium' | 'high';
  estimatedResolutionTime: string;
  recommendedDepartment: string;
}

interface AIIssueCategorizerProps {
  description?: string;
  image?: File;
  onCategorySelect?: (suggestion: CategorySuggestion) => void;
}

const AIIssueCategorizer: React.FC<AIIssueCategorizerProps> = ({
  description,
  image,
  onCategorySelect
}) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [suggestions, setSuggestions] = useState<CategorySuggestion[]>([]);
  const [selectedSuggestion, setSelectedSuggestion] = useState<CategorySuggestion | null>(null);

  const analyzeIssue = async () => {
    setAnalyzing(true);
    
    // Simulate AI analysis - Replace with actual AI/ML API call
    setTimeout(() => {
      const mockSuggestions: CategorySuggestion[] = [
        {
          category: 'Roads & Transportation',
          confidence: 92,
          subcategory: 'Pothole',
          priority: 'high',
          estimatedResolutionTime: '5-7 days',
          recommendedDepartment: 'Public Works Department'
        },
        {
          category: 'Roads & Transportation',
          confidence: 78,
          subcategory: 'Road Damage',
          priority: 'medium',
          estimatedResolutionTime: '10-14 days',
          recommendedDepartment: 'Public Works Department'
        },
        {
          category: 'Infrastructure',
          confidence: 65,
          subcategory: 'Drainage Issue',
          priority: 'medium',
          estimatedResolutionTime: '7-10 days',
          recommendedDepartment: 'Municipal Corporation'
        }
      ];

      setSuggestions(mockSuggestions);
      setAnalyzing(false);
    }, 2000);
  };

  const handleSelectSuggestion = (suggestion: CategorySuggestion) => {
    setSelectedSuggestion(suggestion);
    if (onCategorySelect) {
      onCategorySelect(suggestion);
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600 bg-green-100 dark:bg-green-900/30';
    if (confidence >= 60) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30';
    return 'text-orange-600 bg-orange-100 dark:bg-orange-900/30';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'low': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
          <SparklesIcon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-navy-900 dark:text-white">
            AI-Powered Issue Categorization
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Get intelligent category suggestions based on your description and photos
          </p>
        </div>
      </div>

      {/* Input Info */}
      <div className="bg-gray-50 dark:bg-slate-900 rounded-lg p-4 mb-4">
        <div className="space-y-2">
          {description && (
            <div className="flex items-start gap-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Description:</span>
              <span className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                {description}
              </span>
            </div>
          )}
          {image && (
            <div className="flex items-center gap-2">
              <PhotoIcon className="w-5 h-5 text-gray-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Image attached for analysis
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Analyze Button */}
      {suggestions.length === 0 && !analyzing && (
        <button
          onClick={analyzeIssue}
          disabled={!description && !image}
          className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium hover:scale-105 transition-transform shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <SparklesIcon className="w-5 h-5 inline-block mr-2" />
          Analyze with AI
        </button>
      )}

      {/* Analyzing State */}
      {analyzing && (
        <div className="text-center py-8">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
            <ArrowPathIcon className="w-6 h-6 text-purple-600 dark:text-purple-400 animate-spin" />
            <div className="text-left">
              <p className="font-medium text-purple-900 dark:text-purple-100">
                Analyzing your issue...
              </p>
              <p className="text-sm text-purple-600 dark:text-purple-400">
                Processing description and images
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-900 dark:text-white">
              Suggested Categories
            </h4>
            <button
              onClick={analyzeIssue}
              className="text-sm text-royal-600 dark:text-royal-400 hover:underline flex items-center gap-1"
            >
              <ArrowPathIcon className="w-4 h-4" />
              Re-analyze
            </button>
          </div>

          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              onClick={() => handleSelectSuggestion(suggestion)}
              className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                selectedSuggestion === suggestion
                  ? 'border-royal-600 bg-royal-50 dark:bg-royal-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-royal-300 dark:hover:border-royal-700'
              }`}
            >
              {/* Category Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h5 className="font-semibold text-navy-900 dark:text-white">
                      {suggestion.category}
                    </h5>
                    {selectedSuggestion === suggestion && (
                      <CheckCircleIcon className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {suggestion.subcategory}
                  </p>
                </div>
                
                {/* Confidence Badge */}
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${getConfidenceColor(suggestion.confidence)}`}>
                  {suggestion.confidence}% match
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mb-1">Priority</p>
                  <span className={`inline-block px-2 py-1 rounded text-xs font-semibold uppercase ${getPriorityColor(suggestion.priority)}`}>
                    {suggestion.priority}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mb-1">Est. Resolution</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {suggestion.estimatedResolutionTime}
                  </p>
                </div>
              </div>

              {/* Department */}
              <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-500 mb-1">Recommended Department</p>
                <p className="text-sm font-medium text-royal-600 dark:text-royal-400">
                  {suggestion.recommendedDepartment}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* AI Info */}
      <div className="mt-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
        <p className="text-xs text-blue-900 dark:text-blue-100 font-medium mb-1">
          🤖 How it works:
        </p>
        <p className="text-xs text-blue-800 dark:text-blue-200">
          Our AI analyzes your description and images using machine learning to suggest the most accurate category, priority level, and department assignment.
        </p>
      </div>
    </div>
  );
};

export default AIIssueCategorizer;

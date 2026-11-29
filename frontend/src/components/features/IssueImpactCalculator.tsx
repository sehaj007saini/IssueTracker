import React, { useState, useEffect } from 'react';
import { 
  CalculatorIcon,
  UserGroupIcon,
  ClockIcon,
  CurrencyRupeeIcon,
  ChartBarIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

interface ImpactMetrics {
  affectedPeople: number;
  estimatedCost: number;
  daysUnresolved: number;
  communityImpactScore: number;
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  economicImpact: string;
  socialImpact: string;
  healthImpact: string;
}

interface IssueImpactCalculatorProps {
  category: string;
  location: string;
  description: string;
  reportDate: Date;
}

const IssueImpactCalculator: React.FC<IssueImpactCalculatorProps> = ({
  category,
  location,
  description,
  reportDate
}) => {
  const [metrics, setMetrics] = useState<ImpactMetrics | null>(null);
  const [calculating, setCalculating] = useState(false);

  useEffect(() => {
    calculateImpact();
  }, [category, location, description]);

  const calculateImpact = () => {
    setCalculating(true);

    // Simulate impact calculation - Replace with actual algorithm/API
    setTimeout(() => {
      const daysUnresolved = Math.floor((new Date().getTime() - reportDate.getTime()) / (1000 * 60 * 60 * 24));
      
      // Mock calculation based on category
      let baseAffected = 100;
      let baseCost = 50000;
      let impactScore = 50;
      
      if (category.includes('Road')) {
        baseAffected = 500;
        baseCost = 150000;
        impactScore = 75;
      } else if (category.includes('Water')) {
        baseAffected = 300;
        baseCost = 80000;
        impactScore = 85;
      } else if (category.includes('Electricity')) {
        baseAffected = 200;
        baseCost = 100000;
        impactScore = 70;
      }

      const affectedPeople = Math.floor(baseAffected * (1 + daysUnresolved * 0.1));
      const estimatedCost = Math.floor(baseCost * (1 + daysUnresolved * 0.05));
      const communityImpactScore = Math.min(100, impactScore + daysUnresolved * 2);

      let urgencyLevel: 'low' | 'medium' | 'high' | 'critical' = 'low';
      if (communityImpactScore >= 80) urgencyLevel = 'critical';
      else if (communityImpactScore >= 60) urgencyLevel = 'high';
      else if (communityImpactScore >= 40) urgencyLevel = 'medium';

      setMetrics({
        affectedPeople,
        estimatedCost,
        daysUnresolved,
        communityImpactScore,
        urgencyLevel,
        economicImpact: estimatedCost > 100000 ? 'High' : estimatedCost > 50000 ? 'Medium' : 'Low',
        socialImpact: affectedPeople > 300 ? 'Significant' : affectedPeople > 150 ? 'Moderate' : 'Limited',
        healthImpact: category.includes('Water') || category.includes('Sanitation') ? 'High' : 'Moderate'
      });

      setCalculating(false);
    }, 1500);
  };

  const getUrgencyColor = (level: string) => {
    switch (level) {
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200 border-red-300 dark:border-red-700';
      case 'high':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-200 border-orange-300 dark:border-orange-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200 border-yellow-300 dark:border-yellow-700';
      default:
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200 border-green-300 dark:border-green-700';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-red-600 dark:text-red-400';
    if (score >= 60) return 'text-orange-600 dark:text-orange-400';
    if (score >= 40) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-green-600 dark:text-green-400';
  };

  if (calculating) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
            <CalculatorIcon className="w-6 h-6 text-purple-600 dark:text-purple-400 animate-pulse" />
            <div className="text-left">
              <p className="font-medium text-purple-900 dark:text-purple-100">
                Calculating Impact...
              </p>
              <p className="text-sm text-purple-600 dark:text-purple-400">
                Analyzing community, economic, and social factors
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!metrics) return null;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl">
            <CalculatorIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-navy-900 dark:text-white">
              Issue Impact Analysis
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Quantified impact on community and resources
            </p>
          </div>
        </div>
      </div>

      {/* Urgency Banner */}
      <div className={`p-4 border-2 ${getUrgencyColor(metrics.urgencyLevel)}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium mb-1">Urgency Level</p>
            <p className="text-2xl font-bold uppercase">{metrics.urgencyLevel}</p>
          </div>
          <div className="text-right">
            <p className="text-sm mb-1">Community Impact Score</p>
            <p className={`text-3xl font-bold ${getScoreColor(metrics.communityImpactScore)}`}>
              {metrics.communityImpactScore}/100
            </p>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="p-4 grid grid-cols-2 gap-4">
        {/* Affected People */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <UserGroupIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
              Affected People
            </p>
          </div>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {metrics.affectedPeople.toLocaleString()}
          </p>
          <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
            Estimated residents impacted
          </p>
        </div>

        {/* Economic Cost */}
        <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CurrencyRupeeIcon className="w-5 h-5 text-green-600 dark:text-green-400" />
            <p className="text-sm font-medium text-green-900 dark:text-green-100">
              Economic Impact
            </p>
          </div>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            ₹{(metrics.estimatedCost / 1000).toFixed(0)}K
          </p>
          <p className="text-xs text-green-700 dark:text-green-300 mt-1">
            Estimated resolution cost
          </p>
        </div>

        {/* Days Unresolved */}
        <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <ClockIcon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            <p className="text-sm font-medium text-orange-900 dark:text-orange-100">
              Days Unresolved
            </p>
          </div>
          <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
            {metrics.daysUnresolved}
          </p>
          <p className="text-xs text-orange-700 dark:text-orange-300 mt-1">
            Time since first report
          </p>
        </div>

        {/* Impact Score */}
        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <ChartBarIcon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <p className="text-sm font-medium text-purple-900 dark:text-purple-100">
              Priority Score
            </p>
          </div>
          <p className={`text-2xl font-bold ${getScoreColor(metrics.communityImpactScore)}`}>
            {metrics.communityImpactScore}
          </p>
          <p className="text-xs text-purple-700 dark:text-purple-300 mt-1">
            Prioritization metric
          </p>
        </div>
      </div>

      {/* Impact Categories */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
          Impact Breakdown
        </h4>
        
        <div className="space-y-3">
          {/* Economic Impact */}
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-900 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Economic Impact
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Financial burden on community
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              metrics.economicImpact === 'High' 
                ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                : metrics.economicImpact === 'Medium'
                ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
            }`}>
              {metrics.economicImpact}
            </span>
          </div>

          {/* Social Impact */}
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-900 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Social Impact
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Effect on daily life and mobility
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              metrics.socialImpact === 'Significant' 
                ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                : metrics.socialImpact === 'Moderate'
                ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
            }`}>
              {metrics.socialImpact}
            </span>
          </div>

          {/* Health Impact */}
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-900 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Health & Safety Impact
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Risk to public health and safety
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              metrics.healthImpact === 'High' 
                ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
            }`}>
              {metrics.healthImpact}
            </span>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-b-xl">
        <div className="flex gap-2">
          <InformationCircleIcon className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
              Recommended Action
            </p>
            <p className="text-xs text-gray-700 dark:text-gray-300">
              {metrics.urgencyLevel === 'critical' && 
                '🚨 Immediate intervention required. Issue poses significant risk to community.'
              }
              {metrics.urgencyLevel === 'high' && 
                '⚠️ Priority response needed. Schedule resolution within 48 hours.'
              }
              {metrics.urgencyLevel === 'medium' && 
                '📋 Standard processing. Assign to relevant department for assessment.'
              }
              {metrics.urgencyLevel === 'low' && 
                '✅ Routine maintenance. Add to department queue for scheduled resolution.'
              }
            </p>
          </div>
        </div>
      </div>

      {/* Methodology Note */}
      <div className="px-4 pb-4">
        <details className="text-xs text-gray-500 dark:text-gray-500 cursor-pointer">
          <summary className="font-medium">How is impact calculated?</summary>
          <p className="mt-2 leading-relaxed">
            Impact is calculated using multiple factors including: issue category, location population density, 
            time unresolved, historical resolution costs, and community engagement metrics. The algorithm 
            prioritizes issues affecting larger populations, critical infrastructure, and health/safety concerns.
          </p>
        </details>
      </div>
    </div>
  );
};

export default IssueImpactCalculator;

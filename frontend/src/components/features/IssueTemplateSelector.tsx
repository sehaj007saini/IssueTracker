import React, { useState } from 'react';
import { 
  DocumentTextIcon,
  MapPinIcon,
  CameraIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

interface IssueTemplate {
  id: string;
  name: string;
  icon: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  requiredFields: string[];
  requiredPhotos: number;
  estimatedTime: string;
  description: string;
  titleTemplate: string;
  tips: string[];
}

const templates: IssueTemplate[] = [
  {
    id: 'pothole',
    name: 'Pothole',
    icon: '🕳️',
    category: 'ROADS',
    priority: 'high',
    requiredFields: ['location', 'size', 'traffic_impact'],
    requiredPhotos: 2,
    estimatedTime: '2 min',
    description: 'Report a pothole causing traffic issues',
    titleTemplate: 'Pothole at [Location]',
    tips: [
      'Take photo showing full extent of pothole',
      'Include reference object for size (coin, bottle)',
      'Note if water accumulates',
      'Mark as high priority if on main road'
    ]
  },
  {
    id: 'water_leakage',
    name: 'Water Leakage',
    icon: '💧',
    category: 'WATER',
    priority: 'high',
    requiredFields: ['location', 'severity', 'duration'],
    requiredPhotos: 2,
    estimatedTime: '3 min',
    description: 'Report water pipeline leakage or burst',
    titleTemplate: 'Water Leakage at [Location]',
    tips: [
      'Photo of leaking area and water flow',
      'Note if drinking water line',
      'Estimate water wastage',
      'Report immediately if major burst'
    ]
  },
  {
    id: 'street_light',
    name: 'Street Light',
    icon: '💡',
    category: 'ELECTRICITY',
    priority: 'medium',
    requiredFields: ['location', 'pole_number'],
    requiredPhotos: 1,
    estimatedTime: '1 min',
    description: 'Report non-functional street light',
    titleTemplate: 'Street Light Not Working at [Location]',
    tips: [
      'Photo showing dark area at night',
      'Note pole number if visible',
      'Report multiple lights in one submission',
      'Mark high priority if accident-prone area'
    ]
  },
  {
    id: 'garbage_dump',
    name: 'Garbage Dump',
    icon: '🗑️',
    category: 'SANITATION',
    priority: 'high',
    requiredFields: ['location', 'size', 'smell_level'],
    requiredPhotos: 2,
    estimatedTime: '2 min',
    description: 'Report illegal garbage dumping',
    titleTemplate: 'Illegal Garbage Dump at [Location]',
    tips: [
      'Wide shot showing full garbage area',
      'Close-up if medical/hazardous waste',
      'Note if blocking road/drain',
      'Report time (how long it\'s been there)'
    ]
  },
  {
    id: 'stray_animals',
    name: 'Stray Animals',
    icon: '🐕',
    category: 'SAFETY',
    priority: 'medium',
    requiredFields: ['location', 'animal_type', 'aggressive'],
    requiredPhotos: 1,
    estimatedTime: '2 min',
    description: 'Report stray animal menace',
    titleTemplate: 'Stray [Animal] Issue at [Location]',
    tips: [
      'Safe distance photo',
      'Note if aggressive or diseased',
      'Report pack of dogs separately',
      'Mention if near school/hospital'
    ]
  },
  {
    id: 'tree_fallen',
    name: 'Fallen Tree',
    icon: '🌳',
    category: 'SAFETY',
    priority: 'high',
    requiredFields: ['location', 'blocking', 'damage'],
    requiredPhotos: 2,
    estimatedTime: '2 min',
    description: 'Report fallen tree blocking road',
    titleTemplate: 'Fallen Tree Blocking [Location]',
    tips: [
      'Photo showing entire tree',
      'Note if power lines involved',
      'Mark if road is blocked',
      'Report immediately in emergencies'
    ]
  },
  {
    id: 'drain_overflow',
    name: 'Drain Overflow',
    icon: '🌊',
    category: 'SANITATION',
    priority: 'high',
    requiredFields: ['location', 'cause', 'area_affected'],
    requiredPhotos: 2,
    estimatedTime: '2 min',
    description: 'Report overflowing drain or sewage',
    titleTemplate: 'Drain Overflow at [Location]',
    tips: [
      'Photo showing overflow extent',
      'Note if houses are affected',
      'Report if sewage water',
      'Urgent if near residential area'
    ]
  },
  {
    id: 'illegal_construction',
    name: 'Illegal Construction',
    icon: '🏗️',
    category: 'BUILDING',
    priority: 'medium',
    requiredFields: ['location', 'violation_type', 'progress'],
    requiredPhotos: 3,
    estimatedTime: '4 min',
    description: 'Report unauthorized construction',
    titleTemplate: 'Illegal Construction at [Location]',
    tips: [
      'Wide angle of construction site',
      'Close-up of violation',
      'Photo of surroundings',
      'Note if public land encroachment'
    ]
  }
];

interface IssueTemplateSelectorProps {
  onSelect?: (template: IssueTemplate) => void;
}

const IssueTemplateSelector: React.FC<IssueTemplateSelectorProps> = ({ onSelect }) => {
  const [selectedTemplate, setSelectedTemplate] = useState<IssueTemplate | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectTemplate = (template: IssueTemplate) => {
    setSelectedTemplate(template);
    if (onSelect) {
      onSelect(template);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
      default:
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <DocumentTextIcon className="w-6 h-6 text-royal-600 dark:text-royal-400" />
          <div>
            <h3 className="text-lg font-semibold text-navy-900 dark:text-white">
              Quick Report Templates
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Select a template for faster reporting
            </p>
          </div>
        </div>

        {/* Search */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search templates..."
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-royal-500 focus:border-transparent"
        />
      </div>

      {/* Templates Grid */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            onClick={() => handleSelectTemplate(template)}
            className={`border-2 rounded-xl p-4 cursor-pointer transition-all hover:shadow-lg ${
              selectedTemplate?.id === template.id
                ? 'border-royal-600 bg-royal-50 dark:bg-royal-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-royal-300 dark:hover:border-royal-700'
            }`}
          >
            {/* Template Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{template.icon}</span>
                <div>
                  <h4 className="font-semibold text-navy-900 dark:text-white">
                    {template.name}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {template.category}
                  </p>
                </div>
              </div>
              {selectedTemplate?.id === template.id && (
                <CheckCircleIcon className="w-6 h-6 text-green-600" />
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              {template.description}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(template.priority)}`}>
                {template.priority.toUpperCase()}
              </span>
              <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 flex items-center gap-1">
                <ClockIcon className="w-3 h-3" />
                {template.estimatedTime}
              </span>
              <span className="px-2 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 flex items-center gap-1">
                <CameraIcon className="w-3 h-3" />
                {template.requiredPhotos} photos
              </span>
            </div>

            {/* Required Fields */}
            <div className="text-xs text-gray-600 dark:text-gray-400">
              <p className="font-medium mb-1">Required:</p>
              <ul className="list-disc list-inside space-y-0.5">
                {template.requiredFields.map((field, idx) => (
                  <li key={idx}>{field.replace('_', ' ')}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Template Details */}
      {selectedTemplate && (
        <div className="p-4 border-t-2 border-royal-200 dark:border-royal-800 bg-royal-50 dark:bg-royal-900/20">
          <h4 className="font-semibold text-navy-900 dark:text-white mb-2 flex items-center gap-2">
            <MapPinIcon className="w-5 h-5 text-royal-600 dark:text-royal-400" />
            Reporting Tips for {selectedTemplate.name}
          </h4>
          <ul className="space-y-2">
            {selectedTemplate.tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                <CheckCircleIcon className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => onSelect && onSelect(selectedTemplate)}
            className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-royal-600 to-sky-600 text-white rounded-xl font-medium hover:scale-105 transition-transform shadow-lg"
          >
            Use This Template
          </button>
        </div>
      )}

      {/* Stats Footer */}
      <div className="px-4 py-3 bg-gray-50 dark:bg-slate-900 rounded-b-xl border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            {templates.length} templates available
          </span>
          <span className="text-gray-600 dark:text-gray-400">
            Save {selectedTemplate ? `~${selectedTemplate.estimatedTime}` : '~2 min'} per report
          </span>
        </div>
      </div>
    </div>
  );
};

export default IssueTemplateSelector;

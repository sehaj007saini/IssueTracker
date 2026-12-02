import React, { useState } from 'react';

interface ForumPost {
  id: string;
  author: string;
  avatar: string;
  title: string;
  content: string;
  category: string;
  timestamp: string;
  likes: number;
  comments: number;
  isResolved: boolean;
  tags: string[];
}

interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
}

const CommunityForumDiscussion: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewPostModal, setShowNewPostModal] = useState(false);

  const categories = [
    { id: 'all', name: 'All Topics', icon: '📚', count: 156 },
    { id: 'infrastructure', name: 'Infrastructure', icon: '🏗️', count: 42 },
    { id: 'safety', name: 'Public Safety', icon: '🚨', count: 38 },
    { id: 'environment', name: 'Environment', icon: '🌱', count: 31 },
    { id: 'civic', name: 'Civic Issues', icon: '🏛️', count: 28 },
    { id: 'suggestions', name: 'Suggestions', icon: '💡', count: 17 },
  ];

  const forumPosts: ForumPost[] = [
    {
      id: '1',
      author: 'Rajesh Kumar',
      avatar: '👨',
      title: 'Need Better Street Lighting in Sector 15',
      content:
        'The street lights in Sector 15 have been non-functional for over 2 weeks. This is causing safety concerns for residents, especially women and elderly who return home late. Can the authorities look into this urgently?',
      category: 'infrastructure',
      timestamp: '2 hours ago',
      likes: 47,
      comments: 12,
      isResolved: false,
      tags: ['streetlights', 'safety', 'sector15'],
    },
    {
      id: '2',
      author: 'Priya Sharma',
      avatar: '👩',
      title: 'Community Clean-up Drive Success!',
      content:
        'Thanks to everyone who participated in yesterday\'s clean-up drive at Green Park! We collected over 200 kg of waste and planted 50 trees. Special thanks to the municipal corporation for their support.',
      category: 'environment',
      timestamp: '5 hours ago',
      likes: 128,
      comments: 23,
      isResolved: true,
      tags: ['cleanup', 'environment', 'community'],
    },
    {
      id: '3',
      author: 'Amit Patel',
      avatar: '👨',
      title: 'Proposal: Monthly Community Meetings',
      content:
        'I propose we organize monthly community meetings where residents can directly interact with local officials. This will help address issues faster and build stronger community bonds. Thoughts?',
      category: 'suggestions',
      timestamp: '1 day ago',
      likes: 89,
      comments: 34,
      isResolved: false,
      tags: ['proposal', 'community', 'governance'],
    },
    {
      id: '4',
      author: 'Sneha Reddy',
      avatar: '👩',
      title: 'Traffic Congestion at Market Junction',
      content:
        'The traffic situation at Market Junction during peak hours is becoming unmanageable. We need proper traffic signals and perhaps a traffic police presence. Has anyone else noticed this?',
      category: 'civic',
      timestamp: '2 days ago',
      likes: 65,
      comments: 18,
      isResolved: false,
      tags: ['traffic', 'junction', 'signals'],
    },
  ];

  const trendingTopics = [
    { name: 'Street Lighting', posts: 23 },
    { name: 'Water Supply', posts: 19 },
    { name: 'Road Repairs', posts: 17 },
    { name: 'Garbage Collection', posts: 15 },
    { name: 'Park Maintenance', posts: 12 },
  ];

  const filteredPosts =
    selectedCategory === 'all'
      ? forumPosts
      : forumPosts.filter((post) => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-50 to-sky-50 dark:from-navy-950 dark:to-navy-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-navy-900 dark:text-white mb-2">
            💬 Community Forum
          </h1>
          <p className="text-navy-600 dark:text-navy-300">
            Discuss, collaborate, and solve community issues together
          </p>
        </div>

        {/* Search and New Post */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search discussions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 pl-12 rounded-xl border-2 border-navy-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-navy-900 dark:text-white focus:ring-2 focus:ring-royal-500 focus:border-transparent transition-all"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
          </div>
          <button
            onClick={() => setShowNewPostModal(true)}
            className="px-8 py-4 bg-royal-600 text-white rounded-xl font-semibold hover:bg-royal-700 transition-all shadow-lg whitespace-nowrap"
          >
            ➕ New Discussion
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Categories */}
            <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-navy-900 dark:text-white mb-4">
                📂 Categories
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                      selectedCategory === category.id
                        ? 'bg-royal-600 text-white'
                        : 'bg-navy-50 dark:bg-navy-700 text-navy-700 dark:text-navy-300 hover:bg-royal-50 dark:hover:bg-navy-600'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{category.icon}</span>
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <span
                      className={`text-sm ${
                        selectedCategory === category.id ? 'text-white/80' : 'text-navy-500'
                      }`}
                    >
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Trending Topics */}
            <div className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-navy-900 dark:text-white mb-4">
                🔥 Trending Topics
              </h3>
              <div className="space-y-3">
                {trendingTopics.map((topic, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-navy-50 dark:bg-navy-700 rounded-lg cursor-pointer hover:bg-royal-50 dark:hover:bg-navy-600 transition-all"
                  >
                    <span className="text-navy-700 dark:text-navy-300">{topic.name}</span>
                    <span className="text-sm text-navy-500 dark:text-navy-400">
                      {topic.posts} posts
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Community Stats */}
            <div className="bg-gradient-to-br from-royal-600 to-sky-600 rounded-xl p-6 shadow-lg text-white">
              <h3 className="text-lg font-bold mb-4">📊 Community Stats</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-2xl font-bold">2,847</div>
                  <div className="text-sm opacity-90">Total Discussions</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">12,340</div>
                  <div className="text-sm opacity-90">Active Members</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">1,923</div>
                  <div className="text-sm opacity-90">Resolved Issues</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white dark:bg-navy-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                {/* Post Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-4xl">{post.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-1">
                          {post.title}
                        </h3>
                        <div className="flex items-center gap-3 text-sm text-navy-600 dark:text-navy-400">
                          <span className="font-medium">{post.author}</span>
                          <span>•</span>
                          <span>{post.timestamp}</span>
                          <span>•</span>
                          <span className="px-2 py-1 bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300 rounded-lg">
                            {categories.find((c) => c.id === post.category)?.name}
                          </span>
                        </div>
                      </div>
                      {post.isResolved && (
                        <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-lg text-sm font-semibold">
                          ✓ Resolved
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Post Content */}
                <p className="text-navy-700 dark:text-navy-300 mb-4 leading-relaxed">
                  {post.content}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-navy-100 dark:bg-navy-700 text-navy-700 dark:text-navy-300 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Post Actions */}
                <div className="flex items-center gap-6 text-navy-600 dark:text-navy-400">
                  <button className="flex items-center gap-2 hover:text-royal-600 dark:hover:text-royal-400 transition-all">
                    <span>👍</span>
                    <span className="font-medium">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-royal-600 dark:hover:text-royal-400 transition-all">
                    <span>💬</span>
                    <span className="font-medium">{post.comments} comments</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-royal-600 dark:hover:text-royal-400 transition-all">
                    <span>📤</span>
                    <span className="font-medium">Share</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-royal-600 dark:hover:text-royal-400 transition-all ml-auto">
                    <span>🔖</span>
                    <span className="font-medium">Save</span>
                  </button>
                </div>
              </div>
            ))}

            {/* Load More */}
            <div className="text-center">
              <button className="px-8 py-3 bg-white dark:bg-navy-800 text-navy-700 dark:text-navy-300 rounded-xl font-semibold hover:bg-navy-50 dark:hover:bg-navy-700 transition-all shadow-lg">
                Load More Discussions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityForumDiscussion;

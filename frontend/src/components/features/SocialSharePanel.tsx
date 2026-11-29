import { useState } from 'react'

interface SocialSharePanelProps {
  issueTitle?: string
  issueId?: number
  issueUrl?: string
}

export default function SocialSharePanel({ 
  issueTitle = "Check out this civic issue in our community",
  issueId = 123,
  issueUrl = window.location.href
}: SocialSharePanelProps) {
  const [copied, setCopied] = useState(false)
  const [showPanel, setShowPanel] = useState(false)

  const shareText = `${issueTitle} - Help us resolve this issue! #CivicDuty #IndiaLocalProblems`
  const encodedText = encodeURIComponent(shareText)
  const encodedUrl = encodeURIComponent(issueUrl)

  const socialPlatforms = [
    {
      name: 'WhatsApp',
      icon: '💬',
      color: 'from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700',
      url: `https://wa.me/?text=${encodedText}%20${encodedUrl}`
    },
    {
      name: 'Twitter',
      icon: '🐦',
      color: 'from-sky-400 to-sky-600',
      hoverColor: 'hover:from-sky-500 hover:to-sky-700',
      url: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`
    },
    {
      name: 'Facebook',
      icon: '📘',
      color: 'from-blue-500 to-blue-700',
      hoverColor: 'hover:from-blue-600 hover:to-blue-800',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
    },
    {
      name: 'LinkedIn',
      icon: '💼',
      color: 'from-blue-600 to-blue-800',
      hoverColor: 'hover:from-blue-700 hover:to-blue-900',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
    },
    {
      name: 'Telegram',
      icon: '✈️',
      color: 'from-sky-500 to-sky-600',
      hoverColor: 'hover:from-sky-600 hover:to-sky-700',
      url: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`
    },
    {
      name: 'Email',
      icon: '📧',
      color: 'from-navy-500 to-navy-700',
      hoverColor: 'hover:from-navy-600 hover:to-navy-800',
      url: `mailto:?subject=${encodeURIComponent(issueTitle)}&body=${encodedText}%20${encodedUrl}`
    }
  ]

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText} ${issueUrl}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleShare = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer,width=600,height=600')
  }

  return (
    <div className="relative">
      {/* Share Button */}
      <button
        onClick={() => setShowPanel(!showPanel)}
        className="inline-flex items-center gap-2 px-4 py-2 bg-royal-600 hover:bg-royal-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
        Share Issue
      </button>

      {/* Share Panel */}
      {showPanel && (
        <div className="absolute top-full mt-2 right-0 z-50 w-80 bg-white dark:bg-navy-800 rounded-2xl shadow-2xl border border-navy-200 dark:border-navy-700 p-6 animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">Share this issue</h3>
            <button
              onClick={() => setShowPanel(false)}
              className="p-1 hover:bg-navy-100 dark:hover:bg-navy-700 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 text-navy-600 dark:text-navy-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Social Platform Grid */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {socialPlatforms.map((platform) => (
              <button
                key={platform.name}
                onClick={() => handleShare(platform.url)}
                className={`flex flex-col items-center gap-2 p-3 bg-gradient-to-br ${platform.color} ${platform.hoverColor} rounded-xl shadow-md text-white transition-all transform hover:scale-110`}
              >
                <span className="text-2xl">{platform.icon}</span>
                <span className="text-xs font-semibold">{platform.name}</span>
              </button>
            ))}
          </div>

          {/* Copy Link Section */}
          <div className="pt-4 border-t border-navy-200 dark:border-navy-700">
            <label className="block text-sm font-semibold text-navy-700 dark:text-navy-300 mb-2">
              Or copy link
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={issueUrl}
                readOnly
                className="flex-1 px-3 py-2 bg-navy-50 dark:bg-navy-900/50 border border-navy-300 dark:border-navy-700 rounded-lg text-sm text-navy-900 dark:text-white"
              />
              <button
                onClick={copyToClipboard}
                className={`px-4 py-2 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                  copied
                    ? 'bg-success-500 text-white'
                    : 'bg-royal-600 hover:bg-royal-700 text-white'
                }`}
              >
                {copied ? (
                  <span className="flex items-center gap-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Copied!
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Share Stats */}
          <div className="mt-4 p-3 bg-sky-50 dark:bg-sky-900/20 rounded-xl border border-sky-200 dark:border-sky-800">
            <div className="flex items-center justify-between text-sm">
              <span className="text-navy-600 dark:text-navy-400">Help spread awareness!</span>
              <span className="font-bold text-sky-600 dark:text-sky-400">+5 XP per share</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

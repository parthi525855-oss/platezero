'use client'

import { X, Check } from 'lucide-react'
import { Card } from './ui/card'
import { useState } from 'react'

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ShareModal({ isOpen, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const shareUrl = 'https://platezero.com'
  const shareText = 'Join PlateZero in fighting food waste and hunger in India. Learn about the contrast, calculate your impact, and take action! 🌍'

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleWhatsApp = () => {
    const encodedText = encodeURIComponent(`${shareText}\n\n${shareUrl}`)
    window.open(`https://wa.me/?text=${encodedText}`, '_blank')
  }

  const handleTwitter = () => {
    const encodedText = encodeURIComponent(shareText)
    window.open(`https://twitter.com/intent/tweet?text=${encodedText}&url=${shareUrl}`, '_blank')
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-card">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-foreground">Share This Cause</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <p className="text-muted-foreground text-center mb-8">
            Spread the word about PlateZero and inspire others to fight food waste and hunger.
          </p>

          {/* WhatsApp */}
          <button
            onClick={handleWhatsApp}
            className="w-full flex items-center justify-center gap-3 p-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
          >
            <span className="text-xl">💬</span>
            Share on WhatsApp
          </button>

          {/* Twitter */}
          <button
            onClick={handleTwitter}
            className="w-full flex items-center justify-center gap-3 p-4 bg-black hover:bg-gray-900 text-white font-semibold rounded-lg transition-colors"
          >
            <span className="text-xl">𝕏</span>
            Share on Twitter/X
          </button>

          {/* Copy Link */}
          <button
            onClick={handleCopyLink}
            className={`w-full flex items-center justify-center gap-3 p-4 font-semibold rounded-lg transition-colors ${
              copied
                ? 'bg-solution/20 text-solution'
                : 'bg-secondary hover:bg-border text-foreground'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" />
                Copied to Clipboard!
              </>
            ) : (
              <>
                <span className="text-xl">🔗</span>
                Copy Link
              </>
            )}
          </button>
        </div>

        {/* Footer */}
        <div className="border-t border-border p-6 bg-secondary">
          <button
            onClick={onClose}
            className="w-full bg-foreground/10 hover:bg-foreground/20 text-foreground font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </Card>
    </div>
  )
}

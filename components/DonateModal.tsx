'use client'

import { X } from 'lucide-react'
import { Card } from './ui/card'

interface DonateModalProps {
  isOpen: boolean
  onClose: () => void
}

const ngos = [
  {
    name: 'Robin Hood Army',
    description: 'Surplus food rescue and redistribution network',
    link: 'https://www.robinhoodarmy.com',
    color: 'waste',
  },
  {
    name: 'Akshaya Patra',
    description: 'Mid-day meal scheme providing free food to school children',
    link: 'https://www.akshayapatra.org',
    color: 'solution',
  },
  {
    name: 'Feeding India',
    description: 'Platform connecting surplus food to those in need',
    link: 'https://www.feedingindia.org',
    color: 'waste',
  },
  {
    name: 'No Food Waste',
    description: 'Fighting food waste through technology and community',
    link: 'https://www.nofoodwaste.org',
    color: 'solution',
  },
]

export function DonateModal({ isOpen, onClose }: DonateModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-card max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-card">
          <h2 className="text-2xl font-bold text-foreground">Support These Organizations</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <p className="text-muted-foreground mb-6">
            Choose any of these trusted organizations working to fight food waste and hunger in India. Your donation will make a direct impact.
          </p>

          {ngos.map((ngo, idx) => {
            const borderColor = ngo.color === 'waste' ? 'border-l-waste' : 'border-l-solution'
            const iconBg = ngo.color === 'waste' ? 'bg-waste/20 text-waste' : 'bg-solution/20 text-solution'

            return (
              <Card key={idx} className={`p-6 border-l-4 ${borderColor} hover:shadow-lg transition-shadow`}>
                <div className="flex items-start gap-4">
                  <div className={`${iconBg} w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 text-xl font-bold`}>
                    ❤️
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-foreground mb-2">{ngo.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{ngo.description}</p>
                    <a
                      href={ngo.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-block ${
                        ngo.color === 'waste'
                          ? 'bg-waste hover:bg-orange-600'
                          : 'bg-solution hover:bg-green-700'
                      } text-white font-semibold py-2 px-6 rounded-lg transition-colors`}
                    >
                      Donate Now →
                    </a>
                  </div>
                </div>
              </Card>
            )
          })}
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

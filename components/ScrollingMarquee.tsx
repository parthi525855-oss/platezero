'use client'

import { useEffect, useState } from 'react'

const facts = [
  '🍽️ 40% of food produced globally is wasted',
  '💔 1 in 9 people go hungry worldwide',
  '💧 1 trillion liters of water wasted through food waste annually',
  '🌍 Food waste generates 8-10% of global greenhouse gas emissions',
  '🇮🇳 195 million people in India face hunger',
  '💰 ₹500+ crores lost daily in wasted food in India',
  '🚛 ⅓ of food supply chain losses occur in developing countries',
  '♻️ Reducing waste by just 25% could feed all hungry people',
  '🌱 14% of global food is lost before reaching markets',
  '👨‍🍳 Average household wastes 50kg of food annually',
]

export function ScrollingMarquee() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="bg-gradient-to-r from-waste to-orange-500 py-4 overflow-hidden">
        <div className="flex gap-8 whitespace-nowrap">
          {facts.map((fact, idx) => (
            <span key={idx} className="text-white font-semibold inline-block text-sm">
              {fact}
            </span>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-r from-waste to-orange-500 py-4 overflow-hidden">
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .marquee-content {
          animation: scroll 40s linear infinite;
        }
        .marquee-content:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="flex gap-8 marquee-content">
        {[...facts, ...facts].map((fact, idx) => (
          <span key={idx} className="text-white font-semibold inline-block text-sm md:text-base whitespace-nowrap">
            {fact}
          </span>
        ))}
      </div>
    </div>
  )
}

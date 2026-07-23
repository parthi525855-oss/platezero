'use client'

import { Card } from './ui/card'
import { ArrowDown } from 'lucide-react'

const chainSteps = [
  {
    stage: 'Overproduction',
    desc: 'Restaurants & stores prepare excess food',
    waste: '40%',
    color: 'waste',
    impact: '~670M tons daily',
  },
  {
    stage: 'Household Waste',
    desc: 'Families throw away spoiled or uneaten food',
    waste: '25%',
    color: 'waste',
    impact: '~1.3B people go hungry',
  },
  {
    stage: 'Distribution Loss',
    desc: 'Supply chain inefficiencies & poor storage',
    waste: '20%',
    color: 'waste',
    impact: '~$408B lost annually in India',
  },
  {
    stage: 'Consumer Behavior',
    desc: 'Expiry dates & aesthetic preferences',
    waste: '15%',
    color: 'waste',
    impact: '~2.9 trillion tons wasted globally',
  },
]

const solutionSteps = [
  {
    stage: 'Rescue & Redistribution',
    desc: 'NGOs collect surplus food and feed the hungry',
    saved: '↑ 45%',
    color: 'solution',
  },
  {
    stage: 'Community Programs',
    desc: 'Awareness & education on sustainable eating',
    saved: '↑ 30%',
    color: 'solution',
  },
  {
    stage: 'Technology & Innovation',
    desc: 'Apps connect surplus food with those in need',
    saved: '↑ 50%',
    color: 'solution',
  },
  {
    stage: 'Policy & Action',
    desc: 'Governments incentivize food rescue programs',
    saved: '↑ 25%',
    color: 'solution',
  },
]

export function WasteChain() {
  return (
    <div className="space-y-16">
      {/* Waste Chain */}
      <div>
        <h2 className="text-3xl font-bold text-waste mb-4">The Waste Chain</h2>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          See how food waste happens at every stage and the staggering impact it has on hunger and the environment.
        </p>

        <div className="space-y-4">
          {chainSteps.map((step, idx) => (
            <div key={idx}>
              <Card className="p-6 md:p-8 bg-white border-waste/20 hover:border-waste/50 transition-all hover:shadow-lg">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-waste mb-2">{step.stage}</h3>
                    <p className="text-foreground text-base leading-relaxed max-w-xl">{step.desc}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-5xl font-bold text-waste mb-1">{step.waste}</p>
                    <p className="text-sm text-muted-foreground font-medium">of waste</p>
                  </div>
                </div>
                <div className="bg-waste/5 rounded-lg p-4 border border-waste/10">
                  <p className="text-sm font-semibold text-waste">Global Impact: {step.impact}</p>
                </div>
              </Card>
              {idx < chainSteps.length - 1 && (
                <div className="flex justify-center py-2">
                  <ArrowDown className="w-6 h-6 text-waste/50 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Solution Chain */}
      <div>
        <h2 className="text-3xl font-bold text-solution mb-4">The Solution Chain</h2>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Discover how communities, organizations, and individuals are combating food waste and hunger.
        </p>

        <div className="space-y-4">
          {solutionSteps.map((step, idx) => (
            <div key={idx}>
              <Card className="p-6 md:p-8 bg-white border-solution/20 hover:border-solution/50 transition-all hover:shadow-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-solution mb-2">{step.stage}</h3>
                    <p className="text-foreground text-base leading-relaxed max-w-xl">{step.desc}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-5xl font-bold text-solution mb-1">{step.saved}</p>
                    <p className="text-sm text-muted-foreground font-medium">potential</p>
                  </div>
                </div>
              </Card>
              {idx < solutionSteps.length - 1 && (
                <div className="flex justify-center py-2">
                  <ArrowDown className="w-6 h-6 text-solution/50 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <Card className="p-8 md:p-12 bg-gradient-to-r from-waste/10 to-solution/10 border-2 border-dashed border-waste/30">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-waste mb-2">1.3B</p>
            <p className="text-foreground font-semibold">People go hungry daily</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-waste mb-2">~40%</p>
            <p className="text-foreground font-semibold">Of food is wasted globally</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-solution mb-2">YOU</p>
            <p className="text-foreground font-semibold">Can make a difference</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

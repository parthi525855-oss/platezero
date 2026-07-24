'use client'

import { useState } from 'react'
import { Card } from './ui/card'
import { Send } from 'lucide-react'
import { ActionCard } from './ActionCard'

const initialPledges = [
  { name: 'Rajesh Kumar', city: 'Mumbai', pledge: 'I will reduce my daily food waste by 50%' },
  { name: 'Priya Singh', city: 'Delhi', pledge: 'Volunteering at local food rescue programs' },
  { name: 'Amit Patel', city: 'Bangalore', pledge: 'Donating ₹5000 to food rescue NGOs' },
  { name: 'Sophia Nair', city: 'Kochi', pledge: 'Sharing this cause with 100 people' },
  { name: 'Vikram Desai', city: 'Pune', pledge: 'Starting a community composting initiative' },
]

export function ActNowContent() {
  const [pledgeCount, setPledgeCount] = useState(1247)
  const [pledges, setPledges] = useState(initialPledges)
  const [pledgeName, setPledgeName] = useState('')
  const [pledgeCity, setPledgeCity] = useState('')
  const [pledgeText, setPledgeText] = useState('')

  const handleMakePledge = () => {
    if (pledgeName && pledgeCity && pledgeText) {
      const newPledge = {
        name: pledgeName,
        city: pledgeCity,
        pledge: pledgeText,
      }
      setPledges([newPledge, ...pledges.slice(0, 4)])
      setPledgeCount(pledgeCount + 1)
      setPledgeName('')
      setPledgeCity('')
      setPledgeText('')
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Act Now, Change Tomorrow
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Every action counts. Whether you donate, volunteer, pledge, or share—you&apos;re part of the solution to end food waste and hunger.
          </p>
        </div>

        {/* Pledge Counter */}
        <Card className="mb-16 p-8 md:p-12 bg-gradient-to-r from-waste/10 to-solution/10 border-2 border-waste/20">
          <div className="text-center">
            <p className="text-muted-foreground text-lg mb-3">People who have pledged to act</p>
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-waste to-solution bg-clip-text text-transparent mb-3">
              {pledgeCount.toLocaleString()}+
            </h2>
            <p className="text-muted-foreground">
              Join the movement and make your pledge to fight food waste and hunger.
            </p>
          </div>
        </Card>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <ActionCard
            icon="💰"
            title="Donate"
            description="Support food rescue organizations, NGOs, and community programs that work to feed those in need and reduce waste."
            action="Donate Now"
            color="waste"
          />
          <ActionCard
            icon="🤝"
            title="Volunteer"
            description="Dedicate your time to food rescue, community kitchens, or awareness campaigns in your area."
            action="Find Opportunities"
            color="solution"
          />
          <ActionCard
            icon="✋"
            title="Pledge"
            description="Make a public commitment to reduce food waste, change habits, or support sustainable practices in your community."
            action="Make Your Pledge"
            color="waste"
            onClick={() => document.getElementById('pledge-form')?.scrollIntoView({ behavior: 'smooth' })}
          />
          <ActionCard
            icon="📢"
            title="Share"
            description="Spread awareness about food waste and hunger. Share PlateZero with your network and inspire others to act."
            action="Share This Cause"
            color="solution"
          />
        </div>

        {/* Pledge Form */}
        <Card id="pledge-form" className="p-8 md:p-12 bg-card border-2 border-solution/30 mb-16">
          <h2 className="text-3xl font-bold text-solution mb-6">Make Your Pledge</h2>
          <p className="text-muted-foreground mb-8">
            What will you pledge to do to help fight food waste and hunger?
          </p>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                value={pledgeName}
                onChange={(e) => setPledgeName(e.target.value)}
                className="px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-solution"
              />
              <input
                type="text"
                placeholder="City"
                value={pledgeCity}
                onChange={(e) => setPledgeCity(e.target.value)}
                className="px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-solution"
              />
            </div>
            <textarea
              placeholder="What is your pledge? (e.g., I will reduce my food waste by 50%, I will volunteer at local NGOs...)"
              value={pledgeText}
              onChange={(e) => setPledgeText(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-solution"
            />
            <button
              onClick={handleMakePledge}
              className="w-full bg-solution hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Submit Pledge
            </button>
          </div>
        </Card>

        {/* Pledge Wall */}
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Recent Pledges</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pledges.map((pledge, idx) => (
              <Card key={idx} className="p-6 bg-card hover:shadow-lg transition-shadow border-l-4 border-l-solution">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-solution/20 flex items-center justify-center text-solution font-bold flex-shrink-0">
                    {pledge.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-foreground">{pledge.name}</h3>
                      <span className="text-xs px-2 py-1 bg-solution/10 text-solution rounded-full">{pledge.city}</span>
                    </div>
                    <p className="text-sm text-muted-foreground italic">&quot;{pledge.pledge}&quot;</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Impact Section */}
        <Card className="mt-16 p-8 md:p-12 bg-secondary border-solution/30">
          <h2 className="text-2xl font-bold text-solution mb-6">Your Collective Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-waste mb-2">{(pledgeCount * 50).toLocaleString()} kg</p>
              <p className="text-muted-foreground">Food Waste Prevented (Estimate)</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-solution mb-2">{(pledgeCount * 1.5).toLocaleString()}</p>
              <p className="text-muted-foreground">People Being Helped</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-waste mb-2">{(pledgeCount * 250).toLocaleString()} L</p>
              <p className="text-muted-foreground">Water Saved</p>
            </div>
          </div>
        </Card>
      </div>
    </main>
  )
}

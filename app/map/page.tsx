'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HungerMap } from '@/components/HungerMap'
import { Card } from '@/components/ui/card'

export default function MapPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Where Hunger Hits Hardest in India
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore the hunger crisis across Indian states. Each state is color-coded by hunger severity with real data on food waste, challenges, and local NGO support working to make a difference.
            </p>
          </div>

          {/* Key Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 bg-card">
              <p className="text-muted-foreground text-sm mb-2">States with Severe Hunger</p>
              <p className="text-3xl font-bold text-waste">4 States</p>
              <p className="text-xs text-muted-foreground mt-2">Bihar, Jharkhand, UP, MP</p>
            </Card>

            <Card className="p-6 bg-card">
              <p className="text-muted-foreground text-sm mb-2">Total Estimated Food Waste</p>
              <p className="text-3xl font-bold text-foreground">45M+ tonnes</p>
              <p className="text-xs text-muted-foreground mt-2">Annual across all states</p>
            </Card>

            <Card className="p-6 bg-card">
              <p className="text-muted-foreground text-sm mb-2">States with Better Conditions</p>
              <p className="text-3xl font-bold text-solution">5 States</p>
              <p className="text-xs text-muted-foreground mt-2">Kerala, Punjab, Tamil Nadu, etc.</p>
            </Card>
          </div>

          {/* Map Component */}
          <HungerMap />

          {/* Insights Section */}
          <Card className="mt-16 p-8 md:p-12 bg-secondary border border-border">
            <h2 className="text-2xl font-bold text-foreground mb-6">Understanding the Data</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-waste mb-3">Hunger Index Score</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Ranges from 0-100, measuring overall food security. Lower scores indicate more severe hunger crises, while higher scores show improving conditions and better food security situations.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-solution mb-3">Food Waste Estimates</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Annual food waste calculated from agricultural production, distribution losses, retail, and household waste. These figures represent critical opportunities for rescue and redistribution programs.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-3">Primary Challenges</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Vary by region: poverty & agriculture in rural areas, urban migration in cities, geographic isolation in Northeast, and climate impacts across states. Each requires targeted solutions.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-3">NGO Support Network</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Ground-level organizations working in each state with community programs, food distribution, nutrition initiatives, and systemic change efforts to combat hunger.
                </p>
              </div>
            </div>
          </Card>

          {/* CTA Section */}
          <Card className="mt-16 p-8 md:p-12 bg-gradient-to-r from-waste/10 to-solution/10 border-2 border-waste/20">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Help?</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Support NGOs working in your state, reduce food waste, or volunteer with local organizations fighting hunger.
              </p>
              <a
                href="/act"
                className="inline-block bg-waste hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors"
              >
                Get Involved Now
              </a>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  )
}

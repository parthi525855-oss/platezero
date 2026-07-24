import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AutoCounter } from '@/components/AutoCounter'
import { ScrollingMarquee } from '@/components/ScrollingMarquee'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { Leaf, Heart, TrendingDown, Users } from 'lucide-react'

export default function Home() {
  const stats = [
    {
      icon: TrendingDown,
      number: '40%',
      label: 'of food is wasted',
      color: 'waste',
    },
    {
      icon: Heart,
      number: '1.3B',
      label: 'people go hungry daily',
      color: 'solution',
    },
    {
      icon: Leaf,
      number: '8-10%',
      label: 'of global emissions from food waste',
      color: 'waste',
    },
    {
      icon: Users,
      number: '195M',
      label: 'people in India face hunger',
      color: 'solution',
    },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Scrolling Marquee Ticker */}
        <ScrollingMarquee />

        {/* Hero Section - Split Design */}
        <section className="min-h-screen bg-gradient-to-br from-background via-background to-secondary flex items-center">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 md:py-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Left Side - Food Wasted */}
              <div className="md:pr-8 flex flex-col">
                <div className="mb-8">
                  <span className="inline-block px-4 py-2 bg-waste/10 text-waste rounded-full text-sm font-semibold mb-4">
                    The Problem
                  </span>
                  <h1 className="text-4xl md:text-5xl font-bold text-waste leading-tight mb-4">
                    Food Wasted Every Second
                  </h1>
                  <p className="text-lg text-foreground/80 leading-relaxed">
                    While food is being discarded at an alarming rate, millions go hungry. This is PlateZero - a movement to bridge that gap.
                  </p>
                </div>

                <div className="bg-waste/5 border-2 border-waste/30 rounded-xl p-8 md:p-10">
                  <AutoCounter
                    end={450}
                    label="Tonnes of Food Wasted"
                    unit="Every 60 seconds in India"
                    duration={3000}
                  />
                </div>

                <div className="mt-8 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-waste rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Economic Loss</p>
                      <p className="text-sm text-muted-foreground">₹500+ crores lost daily in wasted food</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-waste rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Environmental Impact</p>
                      <p className="text-sm text-muted-foreground">Massive water waste, soil pollution, emissions</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - People Hungry */}
              <div className="md:pl-8 flex flex-col">
                <div className="mb-8">
                  <span className="inline-block px-4 py-2 bg-solution/10 text-solution rounded-full text-sm font-semibold mb-4">
                    The Solution
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold text-solution leading-tight mb-4">
                    Lives That Could Be Fed
                  </h2>
                  <p className="text-lg text-foreground/80 leading-relaxed">
                    Imagine if just a fraction of that wasted food reached those who need it most. Together, we can make it happen.
                  </p>
                </div>

                <div className="bg-solution/5 border-2 border-solution/30 rounded-xl p-8 md:p-10">
                  <AutoCounter
                    end={3100}
                    label="People Fed Daily"
                    unit="Through rescue programs"
                    duration={3000}
                  />
                </div>

                <div className="mt-8 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-solution rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Hunger Crisis</p>
                      <p className="text-sm text-muted-foreground">195M Indians face acute hunger daily</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-solution rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Impact Potential</p>
                      <p className="text-sm text-muted-foreground">Every meal rescued feeds a hungry child</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-balance text-foreground">
              The Global Crisis
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Understanding the scale of food waste and hunger helps us realize the urgency of action.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, idx) => {
                const Icon = stat.icon
                const isBg = stat.color === 'waste' ? 'bg-waste/20' : 'bg-solution/20'
                const textColor = stat.color === 'waste' ? 'text-waste' : 'text-solution'

                return (
                  <Card key={idx} className={`p-6 bg-secondary border-${stat.color}/30`}>
                    <Icon className={`w-10 h-10 ${textColor} mb-4`} />
                    <p className={`text-3xl font-bold ${textColor} mb-2`}>{stat.number}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{stat.label}</p>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-waste/10 to-solution/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground text-balance">
              Ready to Make an Impact?
            </h2>
            <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
              Calculate your food waste, learn from organizations fighting hunger, and join the movement for a world with PlateZero.
            </p>

            <div className="mb-8">
              <Link
                href="/act"
                className="inline-block bg-waste hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg"
              >
                Get Involved Now
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <Link
                href="/calculator"
                className="bg-waste hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                My Impact
              </Link>
              <Link
                href="/ngos"
                className="bg-solution hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                NGO Feed
              </Link>
              <Link
                href="/chain"
                className="bg-waste/80 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Waste Chain
              </Link>
              <Link
                href="/stats"
                className="bg-solution/80 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Statistics
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

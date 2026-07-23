import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { FoodWasteCalculator } from '@/components/FoodWasteCalculator'
import { Card } from '@/components/ui/card'

export const metadata = {
  title: 'Food Waste Calculator - PlateZero',
  description: 'Calculate your household food waste impact and discover how many people you could feed.',
}

export default function CalculatorPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Calculate Your Food Waste Impact
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              See exactly how much food your household wastes and the tangible impact it has on hunger, environment, and economy.
            </p>
          </div>

          {/* Calculator */}
          <FoodWasteCalculator />

          {/* Info Cards */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 bg-white">
              <h3 className="text-lg font-bold text-waste mb-3">How It Works</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Based on household size, meal frequency, and your waste percentage, we calculate your daily, monthly, and yearly food waste impact using data-driven estimates.
              </p>
            </Card>

            <Card className="p-6 bg-white">
              <h3 className="text-lg font-bold text-solution mb-3">Key Metrics</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We measure waste in kg, money lost in rupees, CO₂ emissions in kg, water wasted in liters, and the number of people who could be fed.
              </p>
            </Card>

            <Card className="p-6 bg-white">
              <h3 className="text-lg font-bold text-foreground mb-3">Take Action</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Once you see your impact, join an NGO, change your habits, or support food rescue programs. Every action counts.
              </p>
            </Card>
          </div>

          {/* Tips Section */}
          <Card className="mt-12 p-8 md:p-12 bg-gradient-to-r from-solution/10 to-solution/5 border-solution/30">
            <h2 className="text-2xl font-bold text-solution mb-6">Tips to Reduce Your Food Waste</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Plan Your Meals',
                  desc: 'Make a weekly menu and grocery list to avoid buying excess food.',
                },
                {
                  title: 'Store Properly',
                  desc: 'Learn how to store produce correctly to extend shelf life.',
                },
                {
                  title: 'Use Leftovers',
                  desc: 'Get creative with leftovers or freeze them for later use.',
                },
                {
                  title: 'Donate Surplus',
                  desc: 'Connect with local NGOs to donate excess food safely.',
                },
                {
                  title: 'Compost Scraps',
                  desc: 'Turn organic waste into nutrient-rich compost for gardening.',
                },
                {
                  title: 'Share & Rescue',
                  desc: 'Use apps to share or rescue food from restaurants and shops.',
                },
              ].map((tip, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-2 h-2 bg-solution rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{tip.title}</h4>
                    <p className="text-sm text-muted-foreground">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  )
}

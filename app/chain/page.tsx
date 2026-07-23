import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { WasteChain } from '@/components/WasteChain'

export const metadata = {
  title: 'Food Waste Chain - PlateZero',
  description: 'Understand how food waste happens and the solutions that can help.',
}

export default function ChainPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          {/* Header */}
          <div className="mb-12 text-center">
            <span className="inline-block px-4 py-2 bg-waste/10 text-waste rounded-full text-sm font-semibold mb-4">
              Understanding the Issue
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              The Food Waste & Hunger Chain
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From overproduction to waste, and then to rescue and redistribution. See where the chain breaks and where we can fix it.
            </p>
          </div>

          {/* Main Chain Component */}
          <WasteChain />
        </div>
      </main>
      <Footer />
    </>
  )
}

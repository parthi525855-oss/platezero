import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { NGOCard } from '@/components/NGOCard'

export const metadata = {
  title: 'Food Rescue NGO Feed - PlateZero',
  description: 'Discover organizations working to rescue food waste and feed hungry people in India.',
}

const ngos = [
  {
    id: '1',
    name: 'Robin Hood Army',
    location: 'Pan-India Network',
    description:
      'A guerrilla army of volunteers rescuing and redistributing surplus food from restaurants, caterers, and grocery stores to homeless individuals and disadvantaged communities.',
    impact:
      'Every meal served is a life transformed. Together, we feed the forgotten ones.',
    mealsServed: 150000,
    volunteersActive: 2500,
    website: 'https://www.robinhoodarmy.com',
    image: '🍽️',
  },
  {
    id: '2',
    name: 'Feeding India',
    location: 'Multiple Cities',
    description:
      'Technology-driven platform connecting surplus food from restaurants, caterers, and individuals to feed the poor. They use AI to optimize food distribution.',
    impact:
      'Technology meets compassion. We leverage innovation to fight hunger.',
    mealsServed: 95000,
    volunteersActive: 1200,
    website: 'https://www.feedingindia.org',
    image: '📱',
  },
  {
    id: '3',
    name: 'One Earth Foundation',
    location: 'Delhi & NCR',
    description:
      'Works on food security and waste management through community kitchens and meal distribution programs. They focus on sustainable solutions.',
    impact:
      'Sustainability, dignity, and hope - that\'s what we deliver with every meal.',
    mealsServed: 65000,
    volunteersActive: 800,
    website: 'https://www.oneearth.org',
    image: '🌱',
  },
  {
    id: '4',
    name: 'Akshaya Patra',
    location: 'National Network',
    description:
      'India\'s largest mid-day meal program serving nutritious meals to school children across multiple states. Combating malnutrition through education.',
    impact:
      'Education and nutrition go hand in hand. We believe every child deserves a healthy meal.',
    mealsServed: 500000,
    volunteersActive: 5000,
    website: 'https://www.akshayapatra.org',
    image: '🎓',
  },
  {
    id: '5',
    name: 'FoodForce',
    location: 'Bangalore & Hyderabad',
    description:
      'Connects restaurants with surplus cooked food to registered homeless shelters and orphanages. Uses a simple yet effective mobile app for coordination.',
    impact:
      'Real food. Real impact. One connection at a time.',
    mealsServed: 45000,
    volunteersActive: 650,
    website: 'https://www.foodforceindia.org',
    image: '🚀',
  },
  {
    id: '6',
    name: 'No Plate Left Behind',
    location: 'Mumbai & Surrounding Areas',
    description:
      'Community-run initiative collecting excess food from events, homes, and businesses to feed homeless shelters and care homes. Focus on zero waste.',
    impact:
      'Every plate has a story. We make sure no story ends with hunger.',
    mealsServed: 28000,
    volunteersActive: 450,
    website: 'https://www.noplateleftbehind.org',
    image: '❤️',
  },
]

export default function NGOPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          {/* Header */}
          <div className="mb-12 text-center">
            <span className="inline-block px-4 py-2 bg-solution/10 text-solution rounded-full text-sm font-semibold mb-4">
              Fighting Hunger Together
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Food Rescue Organizations in Action
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Meet the heroes fighting food waste and hunger. These organizations are rescuing surplus food and transforming lives across India.
            </p>
          </div>

          {/* NGO Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {ngos.map((ngo) => (
              <NGOCard key={ngo.id} ngo={ngo} />
            ))}
          </div>

          {/* Impact Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gradient-to-r from-waste/5 to-solution/5 p-8 md:p-12 rounded-xl border border-waste/10">
            <div>
              <p className="text-4xl md:text-5xl font-bold text-waste mb-2">
                {(ngos.reduce((sum, ngo) => sum + ngo.mealsServed, 0) / 1000).toFixed(0)}K
              </p>
              <p className="text-foreground font-semibold text-lg">Meals Served Collectively</p>
              <p className="text-sm text-muted-foreground mt-2">By these organizations alone</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-solution mb-2">
                {ngos.reduce((sum, ngo) => sum + ngo.volunteersActive, 0).toLocaleString()}
              </p>
              <p className="text-foreground font-semibold text-lg">Active Volunteers</p>
              <p className="text-sm text-muted-foreground mt-2">Dedicated to the cause</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-waste mb-2">
                {ngos.length}
              </p>
              <p className="text-foreground font-semibold text-lg">Featured Organizations</p>
              <p className="text-sm text-muted-foreground mt-2">From across India</p>
            </div>
          </div>

          {/* How to Help */}
          <div className="mt-16 bg-white rounded-xl border border-border p-8 md:p-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">How You Can Help</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  number: '1',
                  title: 'Volunteer',
                  desc: 'Join a local organization and help rescue and distribute food.',
                },
                {
                  number: '2',
                  title: 'Donate',
                  desc: 'Contribute funds to support meal programs and operations.',
                },
                {
                  number: '3',
                  title: 'Spread Awareness',
                  desc: 'Share information about these initiatives with your community.',
                },
                {
                  number: '4',
                  title: 'Partner',
                  desc: 'If you own a restaurant or business, partner to donate surplus food.',
                },
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-12 h-12 bg-waste rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    {item.number}
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <p className="text-lg text-muted-foreground mb-6">
              Ready to join the fight against food waste and hunger?
            </p>
            <button className="bg-solution hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg">
              Get Involved Today
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

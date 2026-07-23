import { ExternalLink, Users, TrendingUp } from 'lucide-react'
import { Card } from './ui/card'

interface NGOData {
  id: string
  name: string
  location: string
  description: string
  impact: string
  mealsServed: number
  volunteersActive: number
  website: string
  image: string
}

interface NGOCardProps {
  ngo: NGOData
}

export function NGOCard({ ngo }: NGOCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow bg-white border-border h-full flex flex-col">
      <div className="h-40 bg-gradient-to-br from-waste/20 to-solution/20 flex items-center justify-center text-4xl font-bold text-waste/50">
        {ngo.image}
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-foreground mb-1">{ngo.name}</h3>
        <p className="text-sm text-muted-foreground mb-4">{ngo.location}</p>

        <p className="text-foreground text-sm leading-relaxed mb-4 flex-grow">
          {ngo.description}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-6 py-4 border-y border-border">
          <div>
            <p className="text-xs text-muted-foreground font-semibold">Meals Served</p>
            <p className="text-lg font-bold text-waste flex items-center gap-1 mt-1">
              <TrendingUp className="w-4 h-4" />
              {(ngo.mealsServed / 1000).toFixed(1)}K
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-semibold">Active Volunteers</p>
            <p className="text-lg font-bold text-solution flex items-center gap-1 mt-1">
              <Users className="w-4 h-4" />
              {ngo.volunteersActive}
            </p>
          </div>
        </div>

        <p className="text-sm text-foreground mb-4 italic border-l-4 border-waste/50 pl-3">
          "{ngo.impact}"
        </p>

        <a
          href={ngo.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full bg-waste hover:bg-orange-600 text-white font-semibold py-2 rounded-lg transition-colors"
        >
          Visit Website
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </Card>
  )
}

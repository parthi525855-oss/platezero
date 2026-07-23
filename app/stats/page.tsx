'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Card } from '@/components/ui/card'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const wasteByStage = [
  { stage: 'Overproduction', percentage: 40, value: 267 },
  { stage: 'Household', percentage: 25, value: 167 },
  { stage: 'Distribution', percentage: 20, value: 134 },
  { stage: 'Consumer', percentage: 15, value: 100 },
]

const wasteOverTime = [
  { year: 2018, waste: 350, people_hungry: 2800 },
  { year: 2019, waste: 385, people_hungry: 2950 },
  { year: 2020, waste: 420, people_hungry: 3100 },
  { year: 2021, waste: 445, people_hungry: 3200 },
  { year: 2022, waste: 470, people_hungry: 3350 },
  { year: 2023, waste: 480, people_hungry: 3400 },
  { year: 2024, waste: 450, people_hungry: 3100 },
]

const foodWasteImpact = [
  { category: 'Economic Loss', value: 500 },
  { category: 'Environmental', value: 380 },
  { category: 'Hunger Crisis', value: 420 },
  { category: 'Potential Recovery', value: 290 },
]

const rescuePrograms = [
  { org: 'Robin Hood', meals: 150 },
  { org: 'Feeding India', meals: 95 },
  { org: 'One Earth', meals: 65 },
  { org: 'Akshaya Patra', meals: 500 },
  { org: 'FoodForce', meals: 45 },
  { org: 'No Plate Left', meals: 28 },
]

const COLORS = ['#FF6B35', '#FFA500', '#E8643A', '#FFB6A3']
const RESCUE_COLORS = ['#2D6A4F', '#27AE60', '#81C784', '#A8D8A8']

export default function StatsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          {/* Header */}
          <div className="mb-12 text-center">
            <span className="inline-block px-4 py-2 bg-waste/10 text-waste rounded-full text-sm font-semibold mb-4">
              Data & Insights
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Food Waste Statistics & Data
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore comprehensive data on food waste, hunger, and the impact of rescue organizations across India.
            </p>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Waste by Stage - Pie Chart */}
            <Card className="p-6 bg-card">
              <h3 className="text-xl font-bold text-foreground mb-4">Food Waste by Stage</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={wasteByStage}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ stage, percentage }) => `${stage} ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="percentage"
                  >
                    {wasteByStage.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {wasteByStage.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[idx] }}
                      />
                      <span className="text-foreground font-medium">{item.stage}</span>
                    </div>
                    <span className="text-muted-foreground">{item.value} MT/day</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Waste Trend - Line Chart */}
            <Card className="p-6 bg-card">
              <h3 className="text-xl font-bold text-foreground mb-4">Waste vs Hunger Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={wasteOverTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8e8e5" />
                  <XAxis dataKey="year" stroke="#666661" />
                  <YAxis stroke="#666661" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e8e8e5',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="waste"
                    stroke="#FF6B35"
                    strokeWidth={2}
                    name="Food Waste (MT/day)"
                    dot={{ fill: '#FF6B35', r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="people_hungry"
                    stroke="#2D6A4F"
                    strokeWidth={2}
                    name="People Hungry (thousands)"
                    dot={{ fill: '#2D6A4F', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Impact Metrics - Bar Chart */}
            <Card className="p-6 bg-card">
              <h3 className="text-xl font-bold text-foreground mb-4">Annual Impact (Crores)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={foodWasteImpact}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8e8e5" />
                  <XAxis dataKey="category" stroke="#666661" angle={-45} textAnchor="end" height={80} />
                  <YAxis stroke="#666661" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e8e8e5',
                    }}
                  />
                  <Bar dataKey="value" fill="#FF6B35" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Rescue Programs - Bar Chart */}
            <Card className="p-6 bg-card">
              <h3 className="text-xl font-bold text-foreground mb-4">Meals by Organization (thousands)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={rescuePrograms} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8e8e5" />
                  <XAxis type="number" stroke="#666661" />
                  <YAxis type="category" dataKey="org" stroke="#666661" width={100} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e8e8e5',
                    }}
                  />
                  <Bar dataKey="meals" fill="#2D6A4F" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Key Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="p-6 bg-gradient-to-br from-waste/10 to-waste/5 border-waste/30">
              <p className="text-sm font-semibold text-waste mb-2">Total Food Wasted Daily</p>
              <p className="text-3xl font-bold text-waste mb-1">450 MT</p>
              <p className="text-xs text-muted-foreground">In India</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-solution/10 to-solution/5 border-solution/30">
              <p className="text-sm font-semibold text-solution mb-2">People Going Hungry</p>
              <p className="text-3xl font-bold text-solution mb-1">195M</p>
              <p className="text-xs text-muted-foreground">In India</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-waste/10 to-waste/5 border-waste/30">
              <p className="text-sm font-semibold text-waste mb-2">Economic Loss</p>
              <p className="text-3xl font-bold text-waste mb-1">₹500Cr</p>
              <p className="text-xs text-muted-foreground">Per day</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-solution/10 to-solution/5 border-solution/30">
              <p className="text-sm font-semibold text-solution mb-2">Meals Rescued Daily</p>
              <p className="text-3xl font-bold text-solution mb-1">3,100</p>
              <p className="text-xs text-muted-foreground">By organizations</p>
            </Card>
          </div>

          {/* Insights */}
          <Card className="p-8 md:p-12 bg-card border-2 border-waste/20">
            <h2 className="text-2xl font-bold text-foreground mb-6">Key Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'The Scale of Waste',
                  desc: 'India wastes 450 million tonnes of food daily. If just 10% of this reached the hungry, no one would go to bed without a meal.',
                },
                {
                  title: 'Economic Impact',
                  desc: 'Food waste costs India ₹500 crores daily in economic loss. This amount could feed millions and transform communities.',
                },
                {
                  title: 'Environmental Crisis',
                  desc: 'Food waste accounts for 8-10% of global greenhouse gas emissions. Reducing waste is critical for climate action.',
                },
                {
                  title: 'Hope Through Action',
                  desc: 'Organizations rescue thousands of meals daily. With more support and awareness, this number can exponentially grow.',
                },
              ].map((insight, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-2 h-2 bg-waste rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground mb-2">{insight.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{insight.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">What Can You Do?</h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              These statistics are stark, but they also show us where we can make a difference. Calculate your impact today and join the movement.
            </p>
            <a
              href="/calculator"
              className="inline-block bg-waste hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors"
            >
              Calculate My Impact
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

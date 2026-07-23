'use client'

import { useState } from 'react'
import { Card } from './ui/card'

interface CalculatorResult {
  dailyWaste: number
  monthlyWaste: number
  yearlyWaste: number
  peopleHungry: number
  co2Emissions: number
  waterWasted: number
  cost: number
}

export function FoodWasteCalculator() {
  const [household, setHousehold] = useState(4)
  const [mealFreq, setMealFreq] = useState(3)
  const [wastePercent, setWastePercent] = useState(25)
  const [result, setResult] = useState<CalculatorResult | null>(null)

  const calculateWaste = () => {
    const avgMealWaste = 0.15 // kg per meal
    const dailyWaste = household * mealFreq * avgMealWaste * (wastePercent / 100)
    const monthlyWaste = dailyWaste * 30
    const yearlyWaste = dailyWaste * 365

    // Impact calculations
    const peopleHungry = Math.round(dailyWaste * 6.67) // 1kg feeds ~7 people
    const co2Emissions = yearlyWaste * 2.5 // kg CO2 per kg food
    const waterWasted = yearlyWaste * 1000 // liters
    const cost = yearlyWaste * 15 // ₹ per kg

    setResult({
      dailyWaste: Math.round(dailyWaste * 10) / 10,
      monthlyWaste: Math.round(monthlyWaste * 10) / 10,
      yearlyWaste: Math.round(yearlyWaste * 10) / 10,
      peopleHungry,
      co2Emissions: Math.round(co2Emissions),
      waterWasted: Math.round(waterWasted),
      cost: Math.round(cost),
    })
  }

  return (
    <div className="space-y-6">
      <Card className="p-6 md:p-8 bg-white">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
          Calculate Your Food Waste
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Household Size
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={household}
              onChange={(e) => setHousehold(parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-waste"
            />
            <p className="text-xs text-muted-foreground mt-1">{household} people</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Meals Per Day
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={mealFreq}
              onChange={(e) => setMealFreq(parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-waste"
            />
            <p className="text-xs text-muted-foreground mt-1">{mealFreq} meals</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Waste Percentage
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={wastePercent}
              onChange={(e) => setWastePercent(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-xs text-muted-foreground mt-1">{wastePercent}% food wasted</p>
          </div>
        </div>

        <button
          onClick={calculateWaste}
          className="w-full bg-waste hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition-colors"
        >
          Calculate My Impact
        </button>
      </Card>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-6 bg-waste/5 border-waste/30">
            <p className="text-sm font-medium text-waste mb-2">Daily Waste</p>
            <p className="text-3xl font-bold text-waste">{result.dailyWaste} kg</p>
          </Card>

          <Card className="p-6 bg-waste/5 border-waste/30">
            <p className="text-sm font-medium text-waste mb-2">Monthly Waste</p>
            <p className="text-3xl font-bold text-waste">{result.monthlyWaste} kg</p>
          </Card>

          <Card className="p-6 bg-waste/5 border-waste/30">
            <p className="text-sm font-medium text-waste mb-2">Yearly Waste</p>
            <p className="text-3xl font-bold text-waste">{result.yearlyWaste} kg</p>
          </Card>

          <Card className="p-6 bg-waste/5 border-waste/30">
            <p className="text-sm font-medium text-waste mb-2">Money Wasted</p>
            <p className="text-3xl font-bold text-waste">₹{result.cost.toLocaleString()}</p>
          </Card>

          <Card className="p-6 bg-solution/5 border-solution/30">
            <p className="text-sm font-medium text-solution mb-2">People You Could Feed</p>
            <p className="text-3xl font-bold text-solution">{result.peopleHungry}</p>
          </Card>

          <Card className="p-6 bg-solution/5 border-solution/30">
            <p className="text-sm font-medium text-solution mb-2">CO₂ Emissions</p>
            <p className="text-3xl font-bold text-solution">{result.co2Emissions} kg</p>
          </Card>

          <Card className="p-6 bg-solution/5 border-solution/30">
            <p className="text-sm font-medium text-solution mb-2">Water Wasted</p>
            <p className="text-3xl font-bold text-solution">{result.waterWasted.toLocaleString()} L</p>
          </Card>

          <Card className="p-6 bg-solution/5 border-solution/30">
            <p className="text-sm font-medium text-solution mb-2">Annual Potential</p>
            <p className="text-2xl font-bold text-solution">Feed {result.peopleHungry * 365} people</p>
          </Card>
        </div>
      )}
    </div>
  )
}

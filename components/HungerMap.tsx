'use client'

import { useState } from 'react'
import { statesData, severityLegend } from '@/lib/mapData'
import { Card } from './ui/card'
import { X } from 'lucide-react'

interface SelectedState {
  id: string
  data: any
}

export function HungerMap() {
  const [selectedState, setSelectedState] = useState<SelectedState | null>(null)

  const stateList = [
    { id: 'andhra_pradesh', name: 'Andhra Pradesh', color: statesData.andhra_pradesh.color },
    { id: 'arunachal_pradesh', name: 'Arunachal Pradesh', color: statesData.arunachal_pradesh.color },
    { id: 'assam', name: 'Assam', color: statesData.assam.color },
    { id: 'bihar', name: 'Bihar', color: statesData.bihar.color },
    { id: 'chhattisgarh', name: 'Chhattisgarh', color: statesData.chhattisgarh.color },
    { id: 'goa', name: 'Goa', color: statesData.goa.color },
    { id: 'gujarat', name: 'Gujarat', color: statesData.gujarat.color },
    { id: 'haryana', name: 'Haryana', color: statesData.haryana.color },
    { id: 'himachal_pradesh', name: 'Himachal Pradesh', color: statesData.himachal_pradesh.color },
    { id: 'jharkhand', name: 'Jharkhand', color: statesData.jharkhand.color },
    { id: 'karnataka', name: 'Karnataka', color: statesData.karnataka.color },
    { id: 'kerala', name: 'Kerala', color: statesData.kerala.color },
    { id: 'madhya_pradesh', name: 'Madhya Pradesh', color: statesData.madhya_pradesh.color },
    { id: 'maharashtra', name: 'Maharashtra', color: statesData.maharashtra.color },
    { id: 'manipur', name: 'Manipur', color: statesData.manipur.color },
    { id: 'meghalaya', name: 'Meghalaya', color: statesData.meghalaya.color },
    { id: 'mizoram', name: 'Mizoram', color: statesData.mizoram.color },
    { id: 'nagaland', name: 'Nagaland', color: statesData.nagaland.color },
    { id: 'odisha', name: 'Odisha', color: statesData.odisha.color },
    { id: 'punjab', name: 'Punjab', color: statesData.punjab.color },
    { id: 'rajasthan', name: 'Rajasthan', color: statesData.rajasthan.color },
    { id: 'sikkim', name: 'Sikkim', color: statesData.sikkim.color },
    { id: 'tamil_nadu', name: 'Tamil Nadu', color: statesData.tamil_nadu.color },
    { id: 'telangana', name: 'Telangana', color: statesData.telangana.color },
    { id: 'tripura', name: 'Tripura', color: statesData.tripura.color },
    { id: 'uttar_pradesh', name: 'Uttar Pradesh', color: statesData.uttar_pradesh.color },
    { id: 'uttarakhand', name: 'Uttarakhand', color: statesData.uttarakhand.color },
    { id: 'west_bengal', name: 'West Bengal', color: statesData.west_bengal.color },
  ]

  const handleStateClick = (id: string) => {
    const data = statesData[id as keyof typeof statesData]
    if (data) {
      setSelectedState({ id, data })
    }
  }

  return (
    <div className="space-y-8">
      {/* Legend */}
      <Card className="p-6 bg-card border-border">
        <h3 className="text-lg font-bold text-foreground mb-4">Hunger Severity Legend</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {severityLegend.map((item) => (
            <div key={item.severity} className="flex items-center gap-3">
              <div
                className="w-6 h-6 rounded border border-border"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Map Grid - Color-coded states */}
      <Card className="p-8 bg-card border-border">
        <h3 className="text-lg font-bold text-foreground mb-6 text-center">
          Click on any state to view details
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
          {stateList.map((state) => (
            <button
              key={state.id}
              onClick={() => handleStateClick(state.id)}
              className="p-3 rounded-lg font-medium text-sm transition-all hover:shadow-lg hover:scale-105 text-center"
              style={{
                backgroundColor: state.color,
                color: ['#8B0000', '#FF8C00'].includes(state.color) ? '#fff' : '#000',
              }}
              title={state.name}
            >
              {state.name}
            </button>
          ))}
        </div>
      </Card>

      {/* Popup Modal */}
      {selectedState && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md bg-card border-2 border-waste relative">
            <button
              onClick={() => setSelectedState(null)}
              className="absolute top-4 right-4 text-foreground hover:text-waste transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-6 space-y-4">
              {/* State name with color indicator */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-8 h-8 rounded-full border-2 border-border"
                  style={{ backgroundColor: selectedState.data.color }}
                />
                <h2 className="text-2xl font-bold text-foreground">
                  {selectedState.data.name}
                </h2>
              </div>

              {/* Hunger Index Score */}
              <div className="p-4 bg-secondary rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-1">Hunger Index Score</p>
                <div className="flex items-center gap-2">
                  <p className="text-3xl font-bold text-waste">{selectedState.data.hungerIndex}</p>
                  <span className="text-sm text-muted-foreground">/100</span>
                </div>
                <div className="mt-2 w-full bg-border rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${selectedState.data.hungerIndex}%`,
                      backgroundColor:
                        selectedState.data.hungerIndex < 40
                          ? '#8B0000'
                          : selectedState.data.hungerIndex < 60
                            ? '#FF8C00'
                            : selectedState.data.hungerIndex < 75
                              ? '#FFD700'
                              : '#228B22',
                    }}
                  />
                </div>
              </div>

              {/* Food Waste Estimate */}
              <div className="p-4 bg-secondary rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-1">Estimated Food Waste/Year</p>
                <p className="text-lg font-bold text-foreground">{selectedState.data.foodWasteEstimate}</p>
              </div>

              {/* Main Cause */}
              <div className="p-4 bg-secondary rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-1">Primary Challenge</p>
                <p className="text-foreground">{selectedState.data.mainCause}</p>
              </div>

              {/* NGO Working There */}
              <div className="p-4 bg-solution/10 rounded-lg border border-solution/30">
                <p className="text-sm text-muted-foreground mb-2">Active NGO Support</p>
                <p className="font-bold text-foreground">{selectedState.data.ngo.name}</p>
                <p className="text-sm text-muted-foreground">{selectedState.data.ngo.focus}</p>
              </div>

              {/* Close button */}
              <button
                onClick={() => setSelectedState(null)}
                className="w-full mt-4 bg-waste hover:bg-orange-600 text-white font-bold py-2 rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

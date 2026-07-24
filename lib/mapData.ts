export interface StateData {
  name: string
  hungerIndex: number
  severity: 'severe' | 'moderate' | 'improving' | 'better'
  color: string
  foodWasteEstimate: string
  mainCause: string
  ngo: {
    name: string
    focus: string
  }
}

export const statesData: Record<string, StateData> = {
  andhra_pradesh: {
    name: 'Andhra Pradesh',
    hungerIndex: 58,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '1.2M tonnes/year',
    mainCause: 'Agricultural challenges & water scarcity',
    ngo: {
      name: 'Feed India Foundation',
      focus: 'Community meal programs & crop improvement',
    },
  },
  arunachal_pradesh: {
    name: 'Arunachal Pradesh',
    hungerIndex: 62,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '0.15M tonnes/year',
    mainCause: 'Geographic isolation & limited infrastructure',
    ngo: {
      name: 'Hill Communities Foundation',
      focus: 'Food security in remote areas',
    },
  },
  assam: {
    name: 'Assam',
    hungerIndex: 64,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '1.8M tonnes/year',
    mainCause: 'Flooding & agricultural disruption',
    ngo: {
      name: 'Assam Hunger Relief',
      focus: 'Disaster relief & food distribution',
    },
  },
  bihar: {
    name: 'Bihar',
    hungerIndex: 28,
    severity: 'severe',
    color: '#8B0000',
    foodWasteEstimate: '2.5M tonnes/year',
    mainCause: 'Poverty, low agricultural productivity',
    ngo: {
      name: 'Bihar Food Security Mission',
      focus: 'School feeding & poverty alleviation',
    },
  },
  chhattisgarh: {
    name: 'Chhattisgarh',
    hungerIndex: 52,
    severity: 'moderate',
    color: '#FF8C00',
    foodWasteEstimate: '1.5M tonnes/year',
    mainCause: 'Tribal poverty & limited market access',
    ngo: {
      name: 'Tribal Support Network',
      focus: 'Indigenous community food programs',
    },
  },
  goa: {
    name: 'Goa',
    hungerIndex: 78,
    severity: 'better',
    color: '#228B22',
    foodWasteEstimate: '0.3M tonnes/year',
    mainCause: 'Coastal economy challenges',
    ngo: {
      name: 'Goa Community Kitchen',
      focus: 'Urban food security initiatives',
    },
  },
  gujarat: {
    name: 'Gujarat',
    hungerIndex: 70,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '2.8M tonnes/year',
    mainCause: 'Drought in some districts',
    ngo: {
      name: 'Gujarat Food Bank',
      focus: 'Agricultural waste reduction & distribution',
    },
  },
  haryana: {
    name: 'Haryana',
    hungerIndex: 72,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '1.2M tonnes/year',
    mainCause: 'Migration & seasonal employment gaps',
    ngo: {
      name: 'NCR Food Initiative',
      focus: 'Worker support & food assistance',
    },
  },
  himachal_pradesh: {
    name: 'Himachal Pradesh',
    hungerIndex: 75,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '0.5M tonnes/year',
    mainCause: 'Geographic terrain & seasonal isolation',
    ngo: {
      name: 'Mountain Communities Trust',
      focus: 'Food preservation & distribution networks',
    },
  },
  jharkhand: {
    name: 'Jharkhand',
    hungerIndex: 35,
    severity: 'severe',
    color: '#8B0000',
    foodWasteEstimate: '1.8M tonnes/year',
    mainCause: 'Tribal marginalization & low wages',
    ngo: {
      name: 'Jharkhand Tribal Support',
      focus: 'Community nutrition programs',
    },
  },
  karnataka: {
    name: 'Karnataka',
    hungerIndex: 68,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '2.2M tonnes/year',
    mainCause: 'Coffee & agriculture price volatility',
    ngo: {
      name: 'Deccan Food Trust',
      focus: 'Farmer support & food security',
    },
  },
  kerala: {
    name: 'Kerala',
    hungerIndex: 82,
    severity: 'better',
    color: '#228B22',
    foodWasteEstimate: '0.9M tonnes/year',
    mainCause: 'Minimal (strong social safety net)',
    ngo: {
      name: 'Kerala Community Kitchen',
      focus: 'Elderly care & nutrition programs',
    },
  },
  madhya_pradesh: {
    name: 'Madhya Pradesh',
    hungerIndex: 32,
    severity: 'severe',
    color: '#8B0000',
    foodWasteEstimate: '3.2M tonnes/year',
    mainCause: 'Agricultural poverty & malnutrition',
    ngo: {
      name: 'MP Food Security Network',
      focus: 'Rural nutrition & school meals',
    },
  },
  maharashtra: {
    name: 'Maharashtra',
    hungerIndex: 62,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '4.1M tonnes/year',
    mainCause: 'Urban poverty & drought areas',
    ngo: {
      name: 'Deccan Foundation',
      focus: 'Urban poor & agricultural communities',
    },
  },
  manipur: {
    name: 'Manipur',
    hungerIndex: 48,
    severity: 'moderate',
    color: '#FF8C00',
    foodWasteEstimate: '0.2M tonnes/year',
    mainCause: 'Conflict aftermath & economic disruption',
    ngo: {
      name: 'Northeast Peace Initiative',
      focus: 'Community resilience & food programs',
    },
  },
  meghalaya: {
    name: 'Meghalaya',
    hungerIndex: 56,
    severity: 'moderate',
    color: '#FF8C00',
    foodWasteEstimate: '0.25M tonnes/year',
    mainCause: 'Geographic isolation & infrastructure gaps',
    ngo: {
      name: 'Northeast Food Security',
      focus: 'Highland community support',
    },
  },
  mizoram: {
    name: 'Mizoram',
    hungerIndex: 61,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '0.1M tonnes/year',
    mainCause: 'Agricultural transitions & small economy',
    ngo: {
      name: 'Mizoram Community Kitchen',
      focus: 'Traditional food security',
    },
  },
  nagaland: {
    name: 'Nagaland',
    hungerIndex: 54,
    severity: 'moderate',
    color: '#FF8C00',
    foodWasteEstimate: '0.15M tonnes/year',
    mainCause: 'Limited market integration',
    ngo: {
      name: 'Nagaland Nutrition Network',
      focus: 'Indigenous food systems',
    },
  },
  odisha: {
    name: 'Odisha',
    hungerIndex: 46,
    severity: 'moderate',
    color: '#FF8C00',
    foodWasteEstimate: '1.9M tonnes/year',
    mainCause: 'Cyclones & agricultural instability',
    ngo: {
      name: 'Odisha Resilience Fund',
      focus: 'Disaster relief & food security',
    },
  },
  punjab: {
    name: 'Punjab',
    hungerIndex: 80,
    severity: 'better',
    color: '#228B22',
    foodWasteEstimate: '1.5M tonnes/year',
    mainCause: 'Agricultural prosperity (minimal hunger)',
    ngo: {
      name: 'Punjab Prosperity Trust',
      focus: 'Elderly & vulnerable support',
    },
  },
  rajasthan: {
    name: 'Rajasthan',
    hungerIndex: 50,
    severity: 'moderate',
    color: '#FF8C00',
    foodWasteEstimate: '2.3M tonnes/year',
    mainCause: 'Drought & arid geography',
    ngo: {
      name: 'Desert Communities Foundation',
      focus: 'Water management & food security',
    },
  },
  sikkim: {
    name: 'Sikkim',
    hungerIndex: 76,
    severity: 'better',
    color: '#228B22',
    foodWasteEstimate: '0.08M tonnes/year',
    mainCause: 'Minimal (strong organic farming)',
    ngo: {
      name: 'Sikkim Organic Movement',
      focus: 'Sustainable food systems',
    },
  },
  tamil_nadu: {
    name: 'Tamil Nadu',
    hungerIndex: 79,
    severity: 'better',
    color: '#228B22',
    foodWasteEstimate: '2.5M tonnes/year',
    mainCause: 'Strong economy (minimal hunger)',
    ngo: {
      name: 'Chennai Food Security',
      focus: 'Urban programs & nutrition',
    },
  },
  telangana: {
    name: 'Telangana',
    hungerIndex: 65,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '1.4M tonnes/year',
    mainCause: 'Agricultural modernization ongoing',
    ngo: {
      name: 'Telangana Food Initiative',
      focus: 'Technology-enabled food distribution',
    },
  },
  tripura: {
    name: 'Tripura',
    hungerIndex: 60,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '0.35M tonnes/year',
    mainCause: 'Limited economic opportunities',
    ngo: {
      name: 'Northeast Community Support',
      focus: 'Food production training',
    },
  },
  uttar_pradesh: {
    name: 'Uttar Pradesh',
    hungerIndex: 30,
    severity: 'severe',
    color: '#8B0000',
    foodWasteEstimate: '5.8M tonnes/year',
    mainCause: 'Large population, poverty concentration',
    ngo: {
      name: 'UP Hunger Relief Initiative',
      focus: 'School meals & community kitchens',
    },
  },
  uttarakhand: {
    name: 'Uttarakhand',
    hungerIndex: 71,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '0.6M tonnes/year',
    mainCause: 'Mountain terrain & migration',
    ngo: {
      name: 'Himalayan Community Trust',
      focus: 'Local food system development',
    },
  },
  west_bengal: {
    name: 'West Bengal',
    hungerIndex: 64,
    severity: 'improving',
    color: '#FFD700',
    foodWasteEstimate: '2.8M tonnes/year',
    mainCause: 'Industrial decline & agricultural transition',
    ngo: {
      name: 'Bengal Food Security',
      focus: 'Urban poor & farmers support',
    },
  },
}

export const severityLegend = [
  { severity: 'severe', color: '#8B0000', label: 'Severe Hunger' },
  { severity: 'moderate', color: '#FF8C00', label: 'Moderate Hunger' },
  { severity: 'improving', color: '#FFD700', label: 'Improving' },
  { severity: 'better', color: '#228B22', label: 'Better Situation' },
]

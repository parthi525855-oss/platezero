'use client'

import { useEffect, useState } from 'react'

interface AutoCounterProps {
  end: number
  label: string
  unit: string
  duration?: number
  increment?: number
}

export function AutoCounter({
  end,
  label,
  unit,
  duration = 3000,
  increment = 50,
}: AutoCounterProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let currentValue = 0
    const target = end
    const steps = Math.ceil(duration / 50)
    const stepSize = target / steps

    const interval = setInterval(() => {
      currentValue += stepSize
      if (currentValue >= target) {
        setCount(target)
        clearInterval(interval)
      } else {
        setCount(Math.floor(currentValue))
      }
    }, 50)

    return () => clearInterval(interval)
  }, [end, duration])

  return (
    <div className="text-center">
      <div className="text-5xl md:text-6xl font-bold mb-2 text-balance">
        {count.toLocaleString()}
      </div>
      <div className="text-sm md:text-base font-medium text-muted-foreground mb-2">
        {unit}
      </div>
      <div className="text-lg md:text-xl font-semibold text-foreground">
        {label}
      </div>
    </div>
  )
}

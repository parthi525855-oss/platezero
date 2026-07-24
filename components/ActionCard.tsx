'use client'

import { Card } from './ui/card'
import { ReactNode } from 'react'

interface ActionCardProps {
  icon: ReactNode
  title: string
  description: string
  action: string
  color: 'waste' | 'solution'
  onClick?: () => void
}

export function ActionCard({ icon, title, description, action, color, onClick }: ActionCardProps) {
  const bgColor = color === 'waste' ? 'bg-waste/5 hover:bg-waste/10' : 'bg-solution/5 hover:bg-solution/10'
  const borderColor = color === 'waste' ? 'border-waste/30 hover:border-waste/50' : 'border-solution/30 hover:border-solution/50'
  const textColor = color === 'waste' ? 'text-waste' : 'text-solution'
  const buttonBg = color === 'waste' ? 'bg-waste hover:bg-orange-600' : 'bg-solution hover:bg-green-700'

  return (
    <Card className={`p-8 ${bgColor} border-2 ${borderColor} transition-all cursor-pointer h-full flex flex-col`} onClick={onClick}>
      <div className={`w-16 h-16 ${textColor === 'text-waste' ? 'bg-waste/20' : 'bg-solution/20'} rounded-xl flex items-center justify-center mb-6 text-3xl`}>
        {icon}
      </div>
      <h3 className={`text-2xl font-bold ${textColor} mb-3`}>{title}</h3>
      <p className="text-muted-foreground flex-grow mb-6 leading-relaxed">{description}</p>
      <button className={`${buttonBg} text-white font-semibold py-3 px-6 rounded-lg transition-colors w-full`}>
        {action}
      </button>
    </Card>
  )
}

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ActionCard } from '@/components/ActionCard'
import { ActNowContent } from '@/components/ActNowContent'

export const metadata = {
  title: 'Act Now - PlateZero',
  description: 'Join the movement. Donate, volunteer, pledge, or share to fight food waste and hunger.',
}

export default function ActNowPage() {
  return (
    <>
      <Header />
      <ActNowContent />
      <Footer />
    </>
  )
}

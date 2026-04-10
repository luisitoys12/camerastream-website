import { Navbar } from '@/components/Navbar'
import { Pricing } from '@/components/Pricing'
import { Footer } from '@/components/Footer'
import { FAQ } from '@/components/FAQ'

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-zinc-950">
      <Navbar />
      <div className="pt-24">
        <Pricing />
        <FAQ />
      </div>
      <Footer />
    </main>
  )
}

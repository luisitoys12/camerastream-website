'use client'
import { useState } from 'react'
import { Check, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

const plans = [
  {
    name: 'Starter',
    price: 9.99,
    priceId: process.env.NEXT_PUBLIC_PRICE_STARTER || 'price_1TKVFfF53SSveabWNmIfZHqQ',
    description: 'Perfecto para empezar',
    popular: false,
    features: [
      'SRT streaming',
      '2 plataformas RTMP simultáneas',
      'Resolución hasta 720p',
      '30 FPS',
      'Flip de cámara',
      'Soporte por email',
    ],
  },
  {
    name: 'Pro',
    price: 24.99,
    priceId: process.env.NEXT_PUBLIC_PRICE_PRO || 'price_1TKVFvF53SSveabWmNZOjsJY',
    description: 'Para creadores serios',
    popular: true,
    features: [
      'Todo lo de Starter',
      '5 plataformas RTMP simultáneas',
      'Resolución hasta 1080p',
      '60 FPS',
      'Overlay de estadísticas en vivo',
      'Grabación local simultánea',
      'Control manual de cámara',
      'Soporte prioritario',
    ],
  },
  {
    name: 'Agency',
    price: 79.99,
    priceId: process.env.NEXT_PUBLIC_PRICE_AGENCY || 'price_1TKVG0F53SSveabWF8e5ISOX',
    description: 'Equipos y broadcasters',
    popular: false,
    features: [
      'Todo lo de Pro',
      'Plataformas RTMP ilimitadas',
      'Branding personalizado',
      'API access',
      'Multi-device (5 dispositivos)',
      'Dashboard web de analytics',
      'SLA 99.9%',
      'Soporte dedicado 24/7',
    ],
  },
]

export function Pricing() {
  const [loading, setLoading] = useState<string | null>(null)

  async function handleCheckout(priceId: string, planName: string) {
    setLoading(priceId)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(null)
    }
  }

  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-400 font-semibold text-sm uppercase tracking-widest">Precios</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">Planes para cada nivel</h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Todos los planes incluyen <span className="text-white font-semibold">7 días gratis</span>. Sin tarjeta requerida para el trial.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                'relative rounded-2xl p-8 flex flex-col',
                plan.popular
                  ? 'bg-brand-600/20 border-2 border-brand-500 glow-red scale-105'
                  : 'glass'
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 bg-brand-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    <Zap className="w-3 h-3 fill-current" />
                    MÁS POPULAR
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-zinc-400 text-sm">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-5xl font-black text-white">${plan.price}</span>
                <span className="text-zinc-400 ml-2">/mes</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <span className="text-zinc-300">{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleCheckout(plan.priceId!, plan.name)}
                disabled={loading === plan.priceId}
                className={cn(
                  'w-full font-bold py-4 rounded-xl transition-all text-sm',
                  plan.popular
                    ? 'bg-brand-600 hover:bg-brand-700 text-white'
                    : 'glass hover:bg-white/10 text-white border border-white/20'
                )}
              >
                {loading === plan.priceId ? 'Redirigiendo...' : `Empezar con ${plan.name}`}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-zinc-500 text-sm mt-8">
          Pagos seguros procesados por Stripe · Cancela cuando quieras · Sin contratos
        </p>
      </div>
    </section>
  )
}

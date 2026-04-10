import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative glass rounded-3xl p-12 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 via-transparent to-purple-600/10" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-5xl font-black text-white">
              ¿Listo para ir en vivo?
            </h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">
              Empieza hoy con 7 días gratis. Sin tarjeta de crédito requerida.
            </p>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-lg px-10 py-4 rounded-2xl transition-all glow-red hover:scale-105"
            >
              Comenzar ahora
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

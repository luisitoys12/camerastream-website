'use client'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: '¿Necesito tarjeta para el trial de 7 días?',
    a: 'Sí, Stripe requiere una tarjeta para activar el trial, pero no se cobra nada hasta que terminen los 7 días. Puedes cancelar en cualquier momento antes.',
  },
  {
    q: '¿Funciona en cualquier Android?',
    a: 'Requiere Android 8.0 (Oreo) o superior. Funciona mejor en dispositivos con chipsets Snapdragon 865+ o equivalente para 1080p 60fps.',
  },
  {
    q: '¿Cómo configuro SRT?',
    a: 'Necesitas un servidor SRT (puede ser OBS en tu PC, un servidor de relay, o servicios como Dolby.io). Ingresa la URL srt://host:puerto en la configuración de la app.',
  },
  {
    q: '¿Puedo transmitir a TikTok Live?',
    a: 'TikTok Live requiere un mínimo de 1,000 seguidores para acceso RTMP. Si tienes acceso, añade tu URL y stream key de TikTok en la sección RTMP de la app.',
  },
  {
    q: '¿Cómo cancelo mi suscripción?',
    a: 'Puedes cancelar en cualquier momento desde el portal de cliente de Stripe. Tu acceso continúa hasta el fin del período de facturación.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4">Preguntas frecuentes</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-white font-medium">{faq.q}</span>
                <ChevronDown className={cn('w-5 h-5 text-zinc-400 transition-transform shrink-0', open === i && 'rotate-180')} />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-zinc-400 text-sm leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

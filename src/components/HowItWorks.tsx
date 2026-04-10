import { Settings, Wifi, Play } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: Settings,
    title: 'Configura tus destinos',
    description: 'Abre la app, entra a Configuración y añade tus stream keys de YouTube, Twitch o cualquier servidor SRT.',
  },
  {
    step: '02',
    icon: Wifi,
    title: 'Verifica la conexión',
    description: 'La app te muestra el bitrate en tiempo real y confirma la conexión a cada plataforma antes de ir en vivo.',
  },
  {
    step: '03',
    icon: Play,
    title: '¡Transmite!',
    description: 'Presiona el botón rojo y listo. Tu stream llega a todas las plataformas simultáneamente en segundos.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-400 font-semibold text-sm uppercase tracking-widest">Cómo funciona</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">En 3 pasos</h2>
          <p className="text-zinc-400 text-lg">Sin configuraciones complicadas. Listo en menos de 2 minutos.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-8 left-1/3 right-1/3 h-px bg-gradient-to-r from-brand-600/0 via-brand-600/50 to-brand-600/0" />
          {steps.map((s) => (
            <div key={s.step} className="text-center space-y-4">
              <div className="relative inline-flex">
                <div className="w-16 h-16 rounded-2xl bg-brand-600/20 border border-brand-600/30 flex items-center justify-center">
                  <s.icon className="w-7 h-7 text-brand-400" />
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center">
                  {s.step}
                </span>
              </div>
              <h3 className="text-white font-bold text-xl">{s.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

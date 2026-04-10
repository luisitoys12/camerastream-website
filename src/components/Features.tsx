import { Radio, Layers, Zap, Lock, Sliders, Smartphone } from 'lucide-react'

const features = [
  {
    icon: Radio,
    title: 'SRT de baja latencia',
    description: 'Protocolo SRT (Secure Reliable Transport) con < 200ms de latencia. Ideal para transmisiones profesionales y contribution.',
    color: 'text-brand-400',
    bg: 'bg-brand-400/10',
  },
  {
    icon: Layers,
    title: 'RTMP Multistream',
    description: 'Transmite simultáneamente a YouTube Live, Twitch, Facebook, Kick y TikTok con un solo click.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
  {
    icon: Zap,
    title: 'Encoding por hardware',
    description: 'Usa MediaCodec con aceleración por hardware H.264/H.265 para máxima calidad con mínimo consumo de batería.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
  },
  {
    icon: Sliders,
    title: 'Control total',
    description: 'Ajusta resolución (720p/1080p), bitrate, FPS, ISO y balance de blancos directamente desde la app.',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
  },
  {
    icon: Lock,
    title: 'Stream keys seguras',
    description: 'Tus credenciales se almacenan localmente con cifrado. Nunca pasan por nuestros servidores.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
  },
  {
    icon: Smartphone,
    title: 'Material Design 3',
    description: 'Interfaz nativa construida con Jetpack Compose y Material You. Fluida, accesible y bonita.',
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-400 font-semibold text-sm uppercase tracking-widest">Características</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">
            Todo lo que necesitas para transmitir
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Construido para streamers que exigen lo mejor — desde el hobbyist hasta el broadcaster profesional.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="glass rounded-2xl p-6 hover:bg-white/[0.08] transition-colors group">
              <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <f.icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'
import Link from 'next/link'
import { Play, Download, ChevronDown, Wifi, Zap, Globe } from 'lucide-react'

const platforms = [
  { name: 'YouTube', color: '#FF0000' },
  { name: 'Twitch', color: '#9147FF' },
  { name: 'Facebook', color: '#1877F2' },
  { name: 'Kick', color: '#53FC18' },
  { name: 'TikTok', color: '#FE2C55' },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-zinc-300">v1.0 disponible — 7 días gratis</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
          Transmite en vivo{' '}
          <span className="text-gradient">profesionalmente</span>{' '}
          desde tu Android
        </h1>

        <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          SRT de baja latencia + RTMP multistream simultáneo a todas tus plataformas.
          La alternativa open-source a Prism Live Studio.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 text-sm">
          {[
            { icon: Zap, label: '< 200ms latencia SRT' },
            { icon: Globe, label: '5 plataformas simultáneas' },
            { icon: Wifi, label: '1080p 60fps' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-zinc-400">
              <Icon className="w-4 h-4 text-brand-400" />
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/pricing"
            className="group flex items-center gap-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-lg px-8 py-4 rounded-2xl transition-all glow-red hover:scale-105"
          >
            <Play className="w-5 h-5 fill-current" />
            Empezar 7 días gratis
          </Link>
          <a
            href="https://github.com/luisitoys12/camera-stream-app"
            target="_blank"
            className="flex items-center gap-3 glass hover:bg-white/10 text-white font-semibold text-lg px-8 py-4 rounded-2xl transition-all"
          >
            <Download className="w-5 h-5" />
            Ver en GitHub
          </a>
        </div>

        {/* Platforms */}
        <div className="flex flex-col items-center gap-4">
          <p className="text-zinc-500 text-sm">Compatible con</p>
          <div className="flex flex-wrap justify-center gap-3">
            {platforms.map((p) => (
              <span
                key={p.name}
                className="glass px-4 py-1.5 rounded-full text-sm font-medium text-zinc-300"
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-center pt-8">
          <ChevronDown className="w-6 h-6 text-zinc-600 animate-bounce" />
        </div>
      </div>
    </section>
  )
}

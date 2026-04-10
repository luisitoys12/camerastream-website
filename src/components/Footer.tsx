import Link from 'next/link'
import { Radio, Github, Twitter } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
                <Radio className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl text-white">CameraStream</span>
            </Link>
            <p className="text-zinc-400 text-sm max-w-xs leading-relaxed">
              La app de streaming más poderosa para Android. SRT + RTMP multistream desde tu bolsillo.
            </p>
            <p className="text-zinc-500 text-xs mt-2">by <a href="https://estacionkusmedios.org" target="_blank" className="hover:text-zinc-300 transition-colors">EstacionKUS Medios</a></p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Producto</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              {[['Características', '#features'], ['Precios', '/pricing'], ['Descargar', 'https://github.com/luisitoys12/camera-stream-app/releases']].map(([l, h]) => (
                <li key={l}><Link href={h} className="hover:text-white transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Soporte</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              {[['Documentación', '#'], ['GitHub Issues', 'https://github.com/luisitoys12/camera-stream-app/issues'], ['Email', 'mailto:in3707989@gmail.com']].map(([l, h]) => (
                <li key={l}><Link href={h} className="hover:text-white transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm">© 2026 CameraStream · EstacionKUS Medios · Irapuato, México</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/luisitoys12/camera-stream-app" target="_blank" className="text-zinc-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
            <a href="https://twitter.com" target="_blank" className="text-zinc-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

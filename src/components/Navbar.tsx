'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Radio } from 'lucide-react'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'glass shadow-lg shadow-black/20' : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <Radio className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-xl text-white">CameraStream</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {[['Características', '#features'], ['Cómo funciona', '#how'], ['Precios', '/pricing']].map(([label, href]) => (
            <Link key={href} href={href} className="text-zinc-400 hover:text-white transition-colors text-sm font-medium">
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/luisitoys12/camera-stream-app"
            target="_blank"
            className="text-sm text-zinc-400 hover:text-white transition-colors font-medium px-4 py-2"
          >
            GitHub
          </a>
          <Link
            href="/pricing"
            className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors"
          >
            Empezar gratis
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-zinc-400 hover:text-white">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-white/10 px-6 py-4 space-y-4">
          {[['Características', '#features'], ['Cómo funciona', '#how'], ['Precios', '/pricing'], ['GitHub', 'https://github.com/luisitoys12/camera-stream-app']].map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block text-zinc-300 hover:text-white font-medium">{label}</Link>
          ))}
          <Link href="/pricing" onClick={() => setOpen(false)} className="block bg-brand-600 text-white text-center font-semibold py-3 rounded-xl">Empezar gratis</Link>
        </div>
      )}
    </header>
  )
}

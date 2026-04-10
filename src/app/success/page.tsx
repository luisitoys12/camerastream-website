'use client'
import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, Download, ArrowRight } from 'lucide-react'
import { Suspense } from 'react'

function SuccessContent() {
  const params = useSearchParams()
  const session = params.get('session_id')

  useEffect(() => {
    if (session) {
      // Aqui puedes llamar tu API para activar el plan
      console.log('Checkout completado:', session)
    }
  }, [session])

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-400" />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white mb-3">¡Pago exitoso!</h1>
          <p className="text-zinc-400 text-lg">Tu suscripción a CameraStream está activa. Descarga la app y empieza a transmitir.</p>
        </div>
        <div className="glass rounded-2xl p-6 space-y-4">
          <a
            href="https://github.com/luisitoys12/camera-stream-app/releases"
            target="_blank"
            className="flex items-center justify-center gap-3 w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-4 px-6 rounded-xl transition-colors"
          >
            <Download className="w-5 h-5" />
            Descargar CameraStream
          </a>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full text-zinc-400 hover:text-white transition-colors py-2"
          >
            Volver al inicio <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  )
}

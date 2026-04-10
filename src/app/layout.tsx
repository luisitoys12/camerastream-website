import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CameraStream — Live Streaming App para Android',
  description: 'Transmite en vivo con SRT de baja latencia y RTMP multistream a YouTube, Twitch, Facebook y más. La app de streaming más poderosa para Android.',
  keywords: 'live streaming android, SRT streaming, RTMP multistream, YouTube Live, Twitch streaming app',
  openGraph: {
    title: 'CameraStream — Live Streaming App',
    description: 'SRT + RTMP Multistream para Android',
    type: 'website',
    url: 'https://camerastream.app',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="dark">
      <body>{children}</body>
    </html>
  )
}

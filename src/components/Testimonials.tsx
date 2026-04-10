const reviews = [
  {
    name: 'Carlos M.',
    handle: '@carlosstream_mx',
    text: 'Llevo 3 meses usando CameraStream y es increíble. SRT a mi servidor OBS relay funciona perfecto, latencia mínima. Adiós Prism.',
    stars: 5,
  },
  {
    name: 'Laura V.',
    handle: '@lauralive',
    text: 'El multistream a YouTube y Twitch simultáneo me cambió la vida. Antes necesitaba dos dispositivos, ahora con uno es suficiente.',
    stars: 5,
  },
  {
    name: 'DJ Renzo',
    handle: '@djrenzo_live',
    text: 'Lo uso para transmitir mis sets desde el celular. La calidad de 1080p a 60fps es impresionante para una app mobile.',
    stars: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-400 font-semibold text-sm uppercase tracking-widest">Reseñas</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">Lo que dicen los usuarios</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="glass rounded-2xl p-6 space-y-4">
              <div className="flex gap-1">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">&quot;{r.text}&quot;</p>
              <div>
                <p className="text-white font-semibold text-sm">{r.name}</p>
                <p className="text-zinc-500 text-xs">{r.handle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

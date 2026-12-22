import { ArrowRight, Award } from 'lucide-react'
import { liceoData } from '../data/liceo'
import { WhatsAppIcon } from './SocialIcons'

export default function Hero() {
  const { institucion } = liceoData

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-navy-950 pt-28 pb-16 text-white sm:pt-34 sm:pb-20 lg:pt-40 lg:pb-24"
    >
      {/* Fondo institucional en capas (sin imágenes externas) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950"
      />
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:linear-gradient(to_bottom,white_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 -z-10 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-24 -z-10 h-80 w-80 rounded-full bg-crimson-600/12 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          {/* Insignia superior */}
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gold-500/35 bg-navy-800/75 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-gold-100 shadow-sm sm:text-sm">
            <Award className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
            <span>Sello Liceo Bicentenario</span>
            <span aria-hidden="true" className="text-gold-500/60">
              ·
            </span>
            <span className="text-gold-400">RBD {institucion.rbd}</span>
          </div>

          {/* Título oficial */}
          <h1
            id="hero-title"
            className="mt-6 font-display text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
          >
            {institucion.nombreOficial}
          </h1>

          {/* Lema oficial con acento dorado a la izquierda */}
          <p className="mt-6 border-l-4 border-gold-500 pl-4 font-display text-lg font-semibold text-gold-100 sm:text-xl">
            “{institucion.lema}”
          </p>

          {/* Bajada breve */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {institucion.resumenHero}
          </p>

          {/* Acciones principales */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#especialidades"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 shadow-md shadow-navy-950/40 transition-colors hover:bg-gold-400 sm:text-base"
            >
              <span>Ver Especialidades TP</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contacto"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-white/45 hover:bg-white/10 sm:text-base"
            >
              <WhatsAppIcon className="h-4 w-4 text-gold-400" />
              <span>Contactar al Liceo</span>
            </a>
          </div>
        </div>

        {/* Franja inferior informativa con 4 pilares reales */}
        <div className="mt-14 border-t border-white/12 pt-8 sm:mt-16">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {institucion.pilaresHero.map((pilar, index) => (
              <div
                key={pilar.titulo}
                className="relative flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 backdrop-blur-xs transition-colors hover:border-gold-500/35 hover:bg-white/[0.06]"
              >
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      index === 3 ? 'bg-crimson-600' : 'bg-gold-400'
                    }`}
                  />
                  <span className="font-display text-sm font-bold text-white sm:text-[15px]">
                    {pilar.titulo}
                  </span>
                </div>
                <p className="mt-1.5 pl-4 text-xs text-slate-300">{pilar.detalle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

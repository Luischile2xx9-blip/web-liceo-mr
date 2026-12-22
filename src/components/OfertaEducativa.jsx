import {
  Award,
  BookOpen,
  Briefcase,
  Flame,
  GraduationCap,
  HardHat,
  Layers,
  School,
  Wrench,
} from 'lucide-react'
import { liceoData } from '../data/liceo'

const nivelIconos = {
  parvularia: School,
  basica: BookOpen,
  'media-hc': GraduationCap,
  'media-tp': Wrench,
}

const especialidadIconos = {
  briefcase: Briefcase,
  hardhat: HardHat,
  flame: Flame,
}

export default function OfertaEducativa() {
  const { niveles, especialidadesTP, programasDestacados } = liceoData.ofertaEducativa

  return (
    <section
      id="oferta-educativa"
      aria-labelledby="oferta-title"
      className="border-b border-slate-200/80 bg-slate-50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-crimson-700 uppercase">
            <span aria-hidden="true" className="h-[2px] w-6 bg-gold-500" />
            <span>Oferta Educativa</span>
          </div>
          <h2
            id="oferta-title"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl"
          >
            Trayectoria educativa completa de Prekínder a 4° Medio
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            Continuidad formativa desde Educación Parvularia hasta Enseñanza Media en modalidades
            Científico-Humanista y Técnico-Profesional.
          </p>
        </div>

        {/* Niveles educativos */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {niveles.map((nivel) => {
            const Icono = nivelIconos[nivel.id] || Layers
            const esTP = nivel.id === 'media-tp'

            return (
              <article
                key={nivel.id}
                className={`rounded-2xl border p-5 transition-colors sm:p-6 ${
                  esTP
                    ? 'border-navy-800/20 bg-white shadow-xs ring-1 ring-gold-500/25'
                    : 'border-slate-200 bg-white hover:border-navy-700/30'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      esTP
                        ? 'bg-navy-900 text-gold-400'
                        : 'bg-navy-900/6 text-navy-900'
                    }`}
                  >
                    <Icono className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center rounded-full bg-gold-100 px-2.5 py-1 text-xs font-semibold text-navy-900">
                    {nivel.tramo}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base leading-snug font-bold text-navy-950 sm:text-lg">
                  {nivel.nombre}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {nivel.descripcion}
                </p>
              </article>
            )
          })}
        </div>

        {/* Especialidades Técnico-Profesionales */}
        <div
          id="especialidades"
          className="relative mt-10 overflow-hidden rounded-3xl border border-navy-800 bg-navy-950 p-6 text-white shadow-xl sm:mt-12 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-crimson-600"
          />

          <div className="relative">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-gold-500/35 bg-navy-800/80 px-3 py-1 text-xs font-semibold tracking-wide text-gold-100">
                Enseñanza Media Técnico-Profesional · Desde 3° Medio
              </span>
              <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Especialidades Técnico-Profesionales
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Tres especialidades orientadas al desarrollo de competencias técnicas concretas,
                proyección laboral y continuidad de estudios superiores.
              </p>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-3 md:gap-5">
              {especialidadesTP.map((esp) => {
                const Icono = especialidadIconos[esp.icono] || Briefcase

                return (
                  <article
                    key={esp.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/12 bg-navy-900/80 p-5 backdrop-blur-xs transition-colors hover:border-gold-400/50 hover:bg-navy-800/80 sm:p-6"
                  >
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/30 bg-gold-500/12 text-gold-400">
                        <Icono className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <h4 className="mt-4 font-display text-xl font-bold text-white">
                        {esp.nombre}
                      </h4>
                      <p className="mt-1 text-sm font-semibold text-gold-400">
                        {esp.mencion}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {esp.descripcion}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-3 text-xs font-medium text-slate-300">
                      {esp.pie}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>

        {/* Programas destacados */}
        <div className="mt-10">
          <h3 className="font-display text-xl font-bold tracking-tight text-navy-950 sm:text-2xl">
            Programas y sellos destacados
          </h3>

          <div className="mt-4 grid gap-4 md:grid-cols-2 md:gap-5">
            {programasDestacados.map((programa, index) => {
              const esBicentenario = index === 0
              const Icono = esBicentenario ? Award : GraduationCap

              return (
                <article
                  key={programa.id}
                  className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-1.5 ${
                      esBicentenario ? 'bg-gold-500' : 'bg-crimson-600'
                    }`}
                  />

                  <div className="flex items-start gap-4 pl-2">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        esBicentenario
                          ? 'bg-gold-100 text-gold-600'
                          : 'bg-crimson-50 text-crimson-700'
                      }`}
                    >
                      <Icono className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div>
                      <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                        {programa.etiqueta}
                      </span>
                      <h4 className="mt-1 font-display text-lg font-bold text-navy-950">
                        {programa.titulo}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {programa.descripcion}
                      </p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

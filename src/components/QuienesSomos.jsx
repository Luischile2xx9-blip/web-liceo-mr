import { useState } from 'react'
import { Building2, Compass, Landmark, MapPin, Users } from 'lucide-react'
import { liceoData } from '../data/liceo'

const sellosIconos = [Landmark, Compass, Users]

export default function QuienesSomos() {
  const { institucion, assets, contacto } = liceoData
  const [fotoError, setFotoError] = useState(false)
  const mostrarFoto = Boolean(assets.fachadaUrl && assets.fachadaUrl.trim() && !fotoError)

  return (
    <section
      id="quienes-somos"
      aria-labelledby="quienes-somos-title"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna izquierda: Identidad institucional */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-crimson-700 uppercase">
              <span aria-hidden="true" className="h-[2px] w-6 bg-gold-500" />
              <span>Quiénes Somos</span>
            </div>

            <h2
              id="quienes-somos-title"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl"
            >
              Comunidad educativa pública y laica con sello de excelencia
            </h2>

            <p className="mt-3 text-sm font-semibold text-navy-700 sm:text-base">
              {institucion.dependencia} · RBD {institucion.rbd}
            </p>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              {institucion.descripcionQuienesSomos}
            </p>

            {/* 3 tarjetas de valores */}
            <div className="mt-8 grid gap-3.5 sm:grid-cols-3">
              {institucion.sellosIdentidad.map((sello, index) => {
                const Icono = sellosIconos[index] || Landmark
                return (
                  <div
                    key={sello.titulo}
                    className="rounded-xl border border-slate-200 bg-slate-50/75 p-4 transition-colors hover:border-navy-700/30 hover:bg-white"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                      <Icono className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-display text-sm font-bold text-navy-950">
                      {sello.titulo}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {sello.descripcion}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Columna derecha: Fotografía real o espacio reservado minimalista */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
              {mostrarFoto ? (
                <div className="aspect-[4/3] w-full overflow-hidden bg-navy-950">
                  <img
                    src={assets.fachadaUrl}
                    alt={assets.fachadaAlt}
                    onError={() => setFotoError(true)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="bg-architectural-grid-light relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-slate-100/80 p-8 text-center">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t-2 border-l-2 border-navy-900/20"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 right-4 h-4 w-4 border-t-2 border-r-2 border-navy-900/20"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-navy-900/20"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-4 h-4 w-4 border-r-2 border-b-2 border-navy-900/20"
                  />

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900/8 text-navy-900">
                    <Building2 className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <p className="mt-4 font-display text-base font-bold text-navy-950">
                    Fotografía oficial del establecimiento
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 sm:text-sm">
                    <MapPin className="h-3.5 w-3.5 text-crimson-600" aria-hidden="true" />
                    <span>{contacto.direccionCorta}</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

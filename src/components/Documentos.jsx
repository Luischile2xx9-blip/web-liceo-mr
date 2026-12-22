import { ArrowUpRight, FileText, Globe, Info } from 'lucide-react'
import { liceoData } from '../data/liceo'
import { WhatsAppIcon } from './SocialIcons'

export default function Documentos() {
  const { documentos, contacto } = liceoData

  return (
    <section
      id="documentos"
      aria-labelledby="documentos-title"
      className="border-b border-slate-200/80 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-crimson-700 uppercase">
            <span aria-hidden="true" className="h-[2px] w-6 bg-gold-500" />
            <span>Documentos y Normativa</span>
          </div>
          <h2
            id="documentos-title"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl"
          >
            Transparencia y documentación oficial
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            Acceso rápido a reglamentos, información académica y enlaces oficiales para apoderados,
            estudiantes y docentes.
          </p>
        </div>

        {/* Lista vertical compacta de filas horizontales */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <ul className="divide-y divide-slate-200/80">
            {documentos.map((doc) => {
              const disponible = Boolean(doc.url && doc.url.trim())
              const esEnlaceExterno = disponible && doc.url.startsWith('http')
              const Icono = esEnlaceExterno ? Globe : FileText
              const etiquetaBoton = doc.ctaLabel || 'Ver PDF'

              return (
                <li
                  key={doc.id}
                  className="flex flex-col gap-3 px-4 py-4 transition-colors hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6"
                >
                  <div className="flex min-w-0 items-start gap-3 sm:items-center">
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:mt-0 ${
                        disponible
                          ? 'bg-navy-900 text-gold-400'
                          : 'bg-slate-100 text-navy-800'
                      }`}
                    >
                      <Icono className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-navy-800">
                        {doc.categoria}
                      </span>
                      <h3 className="mt-1 font-display text-sm leading-snug font-bold text-navy-950 sm:text-base">
                        {doc.titulo}
                      </h3>
                      {doc.descripcion && (
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {doc.descripcion}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center sm:justify-end">
                    {disponible ? (
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800 sm:w-auto sm:text-sm"
                      >
                        <span>{etiquetaBoton}</span>
                        <ArrowUpRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500">
                        Por publicar
                      </span>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Nota compacta para solicitar copias oficiales */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-navy-800" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-slate-600">
              ¿Necesitas una copia oficial mientras se publican los PDF? Solicítala por WhatsApp o al
              correo{' '}
              <a
                href={`mailto:${contacto.correoPrincipal}`}
                className="font-semibold text-navy-900 underline decoration-gold-500 underline-offset-2 hover:text-navy-700"
              >
                {contacto.correoPrincipal}
              </a>
              .
            </p>
          </div>

          <a
            href={contacto.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800 sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4 text-gold-400" />
            <span>Solicitar por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  )
}

import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { liceoData } from '../data/liceo'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons'

export default function Contacto() {
  const { contacto, institucion } = liceoData
  const tieneFacebook = Boolean(contacto.redes.facebookUrl && contacto.redes.facebookUrl.trim())

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="bg-slate-50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-crimson-700 uppercase">
            <span aria-hidden="true" className="h-[2px] w-6 bg-gold-500" />
            <span>Contacto y Ubicación</span>
          </div>
          <h2
            id="contacto-title"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl"
          >
            Canales oficiales de atención a la comunidad
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            Comunícate directamente con nuestro establecimiento para consultas de apoderados,
            estudiantes, matrícula o coordinación académica.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Columna izquierda: WhatsApp, Dirección y Horario */}
          <div className="space-y-5 lg:col-span-7">
            {/* Tarjeta principal de WhatsApp / Teléfono */}
            <div className="relative overflow-hidden rounded-2xl border border-navy-800 bg-navy-950 p-6 text-white shadow-lg sm:p-8">
              <div
                aria-hidden="true"
                className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-crimson-600"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-navy-800/80 px-3 py-1 text-xs font-semibold text-gold-100">
                  <WhatsAppIcon className="h-3.5 w-3.5 text-gold-400" />
                  <span>Canal directo vigente</span>
                </span>

                <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                  {contacto.telefonoDisplay}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                  Teléfono y WhatsApp oficial del {institucion.nombreOficial} para orientación y
                  consultas de la comunidad educativa.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={contacto.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Enviar mensaje por WhatsApp</span>
                  </a>

                  <a
                    href={contacto.telefonoHref}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    <span>Llamar al teléfono</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Tarjetas de Dirección y Horario */}
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-crimson-50 text-crimson-700">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-navy-950">
                    Dirección
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {contacto.direccion}
                  </p>
                </div>

                <a
                  href={contacto.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500 underline-offset-4 transition-colors hover:text-navy-700"
                >
                  <span>Abrir en Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-navy-950">
                  Horario de secretaría
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {contacto.horarioSecretaria}
                </p>
              </div>
            </div>
          </div>

          {/* Columna derecha: Correos institucionales y redes sociales */}
          <div className="space-y-5 lg:col-span-5">
            {/* Directorio de correos */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-navy-950 sm:text-lg">
                  Correos institucionales
                </h3>
              </div>

              {/* Correo principal destacado */}
              <div className="mt-4 rounded-xl border border-gold-500/35 bg-gold-100/45 p-4">
                <p className="text-[11px] font-bold tracking-wider text-navy-800 uppercase">
                  Correo oficial principal
                </p>
                <a
                  href={`mailto:${contacto.correoPrincipal}`}
                  className="mt-1 inline-flex items-center gap-1.5 break-all font-display text-base font-bold text-navy-950 hover:text-navy-700"
                >
                  <span>{contacto.correoPrincipal}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                </a>
              </div>

              {/* Otros correos registrados */}
              <ul className="mt-4 divide-y divide-slate-100">
                {contacto.otrosCorreos.map((item) => (
                  <li key={item.email} className="py-2.5 first:pt-1 last:pb-0">
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                      <span className="text-xs font-bold text-navy-900">{item.area}</span>
                      {item.uso && <span className="text-xs text-slate-500">— {item.uso}</span>}
                    </div>
                    <a
                      href={`mailto:${item.email}`}
                      className="mt-0.5 block break-all text-sm text-slate-700 transition-colors hover:text-navy-950 hover:underline"
                    >
                      {item.email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Redes sociales oficiales */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <h3 className="font-display text-base font-bold text-navy-950">
                Redes sociales oficiales
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a
                  href={contacto.redes.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 transition-colors hover:border-navy-800/30 hover:bg-white"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                      <InstagramIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-navy-950">Instagram</p>
                      <p className="truncate text-xs text-slate-600">
                        {contacto.redes.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-navy-700" aria-hidden="true" />
                </a>

                {tieneFacebook && (
                  <a
                    href={contacto.redes.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-14 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 transition-colors hover:border-navy-800/30 hover:bg-white"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                        <FacebookIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-navy-950">Facebook</p>
                        <p className="truncate text-xs text-slate-600">Página oficial</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-navy-700" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

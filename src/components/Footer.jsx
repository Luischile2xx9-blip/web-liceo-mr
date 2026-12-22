import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { liceoData } from '../data/liceo'
import EscudoBadge from './EscudoBadge'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const { institucion, navegacion, contacto } = liceoData
  const tieneFacebook = Boolean(contacto.redes.facebookUrl && contacto.redes.facebookUrl.trim())

  const enlacesFooter = navegacion.flatMap((item) =>
    item.href === '#oferta-educativa'
      ? [item, { label: 'Especialidades TP', href: '#especialidades' }]
      : [item]
  )

  return (
    <footer className="bg-navy-950 text-slate-300">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-navy-800 via-gold-500 to-crimson-600"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identidad */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <EscudoBadge size="footer" />
              <div>
                <p className="font-display text-base font-bold text-white sm:text-lg">
                  {institucion.nombreOficial}
                </p>
                <p className="text-xs font-medium text-gold-400">
                  {institucion.dependencia} · RBD {institucion.rbd}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md border-l-2 border-gold-500/70 pl-3.5 text-sm font-medium text-gold-100/95">
              “{institucion.lema}”
            </p>
          </div>

          {/* Enlaces del sitio en orden consistente con la barra superior */}
          <div className="md:col-span-3">
            <h2 className="font-display text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">
              Navegación
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {enlacesFooter.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`inline-flex items-center py-0.5 transition-colors hover:text-white ${
                      item.href === '#especialidades'
                        ? 'pl-3 text-xs text-slate-400 hover:text-gold-400'
                        : 'text-slate-300'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto rápido y redes sociales */}
          <div className="md:col-span-4">
            <h2 className="font-display text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">
              Contacto Directo
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={contacto.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                  <span>{contacto.direccion}</span>
                </a>
              </li>
              <li>
                <a
                  href={contacto.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold-400" />
                  <span>WhatsApp: {contacto.telefonoDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contacto.correoPrincipal}`}
                  className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                  <span className="break-all">{contacto.correoPrincipal}</span>
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={contacto.redes.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-gold-400/50 hover:bg-white/10"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-gold-400" />
                  <span>{contacto.redes.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                </a>
                {tieneFacebook && (
                  <a
                    href={contacto.redes.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-gold-400/50 hover:bg-white/10"
                  >
                    <FacebookIcon className="h-3.5 w-3.5 text-gold-400" />
                    <span>Facebook</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {institucion.nombreOficial}. Todos los derechos reservados.
          </p>
          <p>Tiltil, Región Metropolitana · Educación Pública y Laica</p>
        </div>
      </div>
    </footer>
  )
}

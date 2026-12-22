import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { liceoData } from '../data/liceo'
import EscudoBadge from './EscudoBadge'
import { WhatsAppIcon } from './SocialIcons'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const { institucion, navegacion, contacto } = liceoData

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-white/10 bg-navy-950/92 shadow-lg shadow-navy-950/30 backdrop-blur-md'
          : 'border-b border-white/5 bg-navy-950/75 backdrop-blur-md'
      }`}
    >
      {/* Línea institucional superior sutil */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-navy-800 via-gold-500 to-crimson-600"
      />

      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8"
      >
        {/* Identidad izquierda */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="group flex min-w-0 items-center gap-3.5 rounded-lg focus-visible:outline-gold-400"
        >
          <EscudoBadge
            size="navbar"
            className="transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <div className="min-w-0">
            <span className="block truncate font-display text-sm font-bold tracking-tight text-white sm:text-base">
              {institucion.nombreCorto}
            </span>
            <span className="block truncate text-[11px] font-medium tracking-wide text-gold-400/90 sm:text-xs">
              {institucion.subtituloNav}
            </span>
          </div>
        </a>

        {/* Enlaces escritorio */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navegacion.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/6 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Acción directa WhatsApp + botón menú móvil */}
        <div className="flex items-center gap-2">
          <a
            href={contacto.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Escribir por WhatsApp al ${contacto.telefonoDisplay}`}
            className="hidden min-h-10 items-center gap-2 rounded-lg bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 shadow-sm transition-colors hover:bg-gold-400 sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Menú móvil desplegable */}
      {menuOpen && (
        <div
          id="menu-movil"
          className="border-t border-white/10 bg-navy-950/98 px-4 pt-3 pb-5 shadow-2xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navegacion.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center rounded-lg px-3.5 text-base font-medium text-slate-100 transition-colors hover:bg-white/8 hover:text-gold-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-white/10 pt-4">
            <a
              href={contacto.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gold-500 px-4 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Escribir por WhatsApp ({contacto.telefonoDisplay})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

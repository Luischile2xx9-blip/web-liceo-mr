import { useState } from 'react'
import { liceoData } from '../data/liceo'

const sizeStyles = {
  sm: {
    container: 'h-10 w-10',
    innerRing: 'inset-[3px]',
    text: 'text-xs tracking-[0.12em]',
    accentBar: 'w-3 h-[2px]',
  },
  md: {
    container: 'h-12 w-12',
    innerRing: 'inset-[3.5px]',
    text: 'text-sm tracking-[0.14em]',
    accentBar: 'w-4 h-[2px]',
  },
  navbar: {
    container: 'h-14 w-14 sm:h-16 sm:w-16',
    innerRing: 'inset-[4px]',
    text: 'text-base tracking-[0.14em]',
    accentBar: 'w-5 h-[2px]',
  },
  footer: {
    container: 'h-16 w-16',
    innerRing: 'inset-[4px]',
    text: 'text-base tracking-[0.14em]',
    accentBar: 'w-5 h-[2px]',
  },
  lg: {
    container: 'h-20 w-20',
    innerRing: 'inset-[5px]',
    text: 'text-xl tracking-[0.16em]',
    accentBar: 'w-6 h-[2.5px]',
  },
}

export default function EscudoBadge({ size = 'md', className = '' }) {
  const escudoUrl = liceoData.assets.escudoUrl || '/escudo.png'
  const { escudoAlt } = liceoData.assets
  const { monograma } = liceoData.institucion
  const [imgError, setImgError] = useState(false)
  const styles = sizeStyles[size] || sizeStyles.md

  if (escudoUrl && !imgError) {
    return (
      <img
        src={escudoUrl}
        alt={escudoAlt}
        onError={() => setImgError(true)}
        loading="eager"
        className={`shrink-0 rounded-full bg-white object-cover p-0.5 ring-2 ring-gold-400/80 shadow-md ${styles.container} ${className}`}
      />
    )
  }

  return (
    <div
      className={`relative flex shrink-0 flex-col items-center justify-center rounded-full border-2 border-gold-500 bg-gradient-to-b from-navy-800 to-navy-950 shadow-md shadow-navy-950/40 select-none ${styles.container} ${className}`}
      role="img"
      aria-label={escudoAlt}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full border border-gold-400/35 ${styles.innerRing}`}
      />
      <span
        className={`font-display leading-none font-extrabold text-gold-100 ${styles.text}`}
      >
        {monograma}
      </span>
      <span
        aria-hidden="true"
        className={`mt-1 rounded-full bg-gradient-to-r from-crimson-600 via-gold-400 to-crimson-600 ${styles.accentBar}`}
      />
    </div>
  )
}

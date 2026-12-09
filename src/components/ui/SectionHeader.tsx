import type { ReactNode } from 'react'

import { cn } from '../../lib/classNames'

interface SectionHeaderProps {
  eyebrow: ReactNode
  title: ReactNode
  description: ReactNode
  // Limita el ancho de la descripción en pantallas grandes
  narrowDescription?: boolean
}

// Encabezado centrado de las secciones públicas del portafolio.
function SectionHeader({
  eyebrow,
  title,
  description,
  narrowDescription = false,
}: SectionHeaderProps) {
  return (
    <div className="mb-14 text-center">
      <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
        {eyebrow}
      </span>

      <h2 className="mt-3 text-4xl font-bold text-white">{title}</h2>

      <p className={cn('mt-4 text-gray-400', narrowDescription && 'mx-auto max-w-2xl')}>
        {description}
      </p>
    </div>
  )
}

export default SectionHeader

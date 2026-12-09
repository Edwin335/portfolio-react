import { ExternalLink } from 'lucide-react'

import type { AdminSection } from '../../../types/admin'

const sectionTexts: Record<AdminSection, { title: string; subtitle: string }> = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Bienvenido al administrador de tu portafolio.',
  },
  proyectos: {
    title: 'Mis proyectos',
    subtitle: 'Administra los proyectos de tu portafolio.',
  },
  contenido: {
    title: 'Contenido del portafolio',
    subtitle: 'Edita la información de las secciones de tu portafolio.',
  },
}

interface AdminHeaderProps {
  activeSection: AdminSection
}

// Título de la sección activa y enlace al portafolio público.
function AdminHeader({ activeSection }: AdminHeaderProps) {
  const { title, subtitle } = sectionTexts[activeSection]

  return (
    <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between md:mb-10">
      <div>
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>

        <p className="mt-2 text-sm text-gray-400 sm:text-base">{subtitle}</p>
      </div>

      <a
        href="/"
        target="_blank"
        rel="noreferrer"
        className="flex w-fit items-center gap-2 text-sm text-violet-400 hover:text-violet-300"
      >
        Ver portafolio
        <ExternalLink size={16} />
      </a>
    </header>
  )
}

export default AdminHeader

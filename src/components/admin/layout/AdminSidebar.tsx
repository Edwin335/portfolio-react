import { FileText, FolderKanban, LayoutDashboard, LogOut, X } from 'lucide-react'

import type { AdminSection } from '../../../types/admin'

interface AdminSidebarProps {
  activeSection: AdminSection
  menuOpen: boolean
  onSectionChange: (section: AdminSection) => void
  onCloseMenu: () => void
  onLogout: () => void
}

// Menú lateral del panel administrativo.
function AdminSidebar({
  activeSection,
  menuOpen,
  onSectionChange,
  onCloseMenu,
  onLogout,
}: AdminSidebarProps) {
  const navButtonClass = (section: AdminSection) =>
    `flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
      activeSection === section
        ? 'bg-violet-600/20 text-violet-300'
        : 'text-gray-400 hover:bg-white/5 hover:text-white'
    }`

  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-50 flex w-1/2 max-w-72 flex-col
        border-r border-white/10 bg-app-surface p-4 shadow-2xl
        transition-transform duration-300
        md:sticky md:top-0 md:z-auto md:flex md:min-h-screen
        md:w-64 md:max-w-none md:shrink-0 md:translate-x-0
        md:border-r md:border-b-0 md:bg-white/[0.02] md:p-6 md:shadow-none
        ${menuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}
    >
      <div className="mb-10 flex items-center justify-between md:mb-12">
        <div>
          <h1 className="text-2xl font-bold">
            EJR<span className="text-violet-400">.</span>
          </h1>
          <p className="mt-1 text-xs text-gray-500">
            Panel administrativo
          </p>
        </div>

        <button
          onClick={onCloseMenu}
          aria-label="Cerrar menú"
          className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white md:hidden"
        >
          <X size={21} />
        </button>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        <button
          onClick={() => onSectionChange('dashboard')}
          className={navButtonClass('dashboard')}
        >
          <LayoutDashboard size={19} />
          Dashboard
        </button>

        <button
          onClick={() => onSectionChange('proyectos')}
          className={navButtonClass('proyectos')}
        >
          <FolderKanban size={19} />
          Proyectos
        </button>

        <button
          onClick={() => onSectionChange('contenido')}
          className={`${navButtonClass('contenido')} gap-2 px-3 md:gap-3 md:px-4`}
        >
          <FileText size={19} className="shrink-0" />
          <span className="min-w-0 break-words text-left md:whitespace-nowrap">
            Contenido del portafolio
          </span>
        </button>
      </nav>

      <button
        onClick={onLogout}
        className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
      >
        <LogOut size={19} />
        Cerrar sesión
      </button>
    </aside>
  )
}

export default AdminSidebar

import { Menu, X } from 'lucide-react'

interface AdminMobileHeaderProps {
  menuOpen: boolean
  onToggleMenu: () => void
  onCloseMenu: () => void
}

// Barra superior y fondo oscuro del menú en pantallas pequeñas.
function AdminMobileHeader({
  menuOpen,
  onToggleMenu,
  onCloseMenu,
}: AdminMobileHeaderProps) {
  return (
    <>
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] p-4 md:hidden">
        <h1 className="text-2xl font-bold">
          EJR<span className="text-violet-400">.</span>
        </h1>

        <button
          onClick={onToggleMenu}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          className="rounded-lg p-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <button
          aria-label="Cerrar menú"
          onClick={onCloseMenu}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}
    </>
  )
}

export default AdminMobileHeader

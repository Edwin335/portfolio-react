import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'
import { useAdminProjects } from '../hooks/useAdminProjects'
import type { Project, ProjectFormData } from '../types/project'
import type { AdminSection } from '../types/admin'
import AdminMobileHeader from '../components/admin/layout/AdminMobileHeader'
import AdminSidebar from '../components/admin/layout/AdminSidebar'
import AdminHeader from '../components/admin/layout/AdminHeader'
import DashboardStats from '../components/admin/dashboard/DashboardStats'
import ProjectList from '../components/admin/projects/ProjectList'
import ProjectForm from '../components/admin/projects/ProjectForm'
import PortfolioContent from '../components/admin/content/PortfolioContent'

function Admin() {
  const navigate = useNavigate()
  const { signOut } = useAuth()
  const { projects, loading, error, deletingId, saveProject, removeProject } =
    useAdminProjects()

  const [activeSection, setActiveSection] = useState<AdminSection>('dashboard')
  const [menuOpen, setMenuOpen] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  async function handleLogout() {
    try {
      await signOut()
    } catch (logoutError) {
      console.error('No fue posible cerrar la sesión:', logoutError)
    }

    navigate('/login')
  }

  function handleSectionChange(section: AdminSection) {
    setActiveSection(section)
    setMenuOpen(false)
  }

  function handleNewProject() {
    setSelectedProject(null)
    setShowForm(true)
  }

  function handleEdit(project: Project) {
    setSelectedProject(project)
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setSelectedProject(null)
  }

  // Si falla, el error llega a ProjectForm, que muestra su mensaje.
  async function handleSaveProject(projectData: ProjectFormData) {
    await saveProject(projectData, selectedProject)
    closeForm()
  }

  async function handleDelete(project: Project) {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar el proyecto "${project.title}"? Esta acción no se puede deshacer.`,
    )

    if (!confirmed) return

    try {
      const { imageDeleted } = await removeProject(project)

      if (!imageDeleted) {
        window.alert(
          'El proyecto fue eliminado, pero no se pudo eliminar su imagen de almacenamiento.',
        )
      }
    } catch {
      window.alert('No fue posible eliminar el proyecto. Inténtalo nuevamente.')
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-app-bg text-white md:flex-row">
      <AdminMobileHeader
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen(!menuOpen)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <AdminSidebar
        activeSection={activeSection}
        menuOpen={menuOpen}
        onSectionChange={handleSectionChange}
        onCloseMenu={() => setMenuOpen(false)}
        onLogout={handleLogout}
      />

      <main className="min-w-0 flex-1 p-4 sm:p-6 md:p-8">
        <AdminHeader activeSection={activeSection} />

        {activeSection === 'dashboard' && <DashboardStats projects={projects} />}

        {activeSection === 'contenido' && <PortfolioContent />}

        {showForm && (
          <ProjectForm
            key={selectedProject?.id ?? 'new'}
            initialProject={selectedProject}
            onCancel={closeForm}
            onSubmit={handleSaveProject}
          />
        )}

        {activeSection === 'proyectos' && (
          <ProjectList
            projects={projects}
            loading={loading}
            error={error}
            deletingId={deletingId}
            onNew={handleNewProject}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  )
}

export default Admin

import { FolderKanban, Plus } from 'lucide-react'

import type { Project } from '../../../types/project'
import Card from '../../ui/Card'
import ProjectCard from './ProjectCard'

interface ProjectListProps {
  projects: Project[]
  loading: boolean
  error: string | null
  deletingId: string | null
  onNew: () => void
  onEdit: (project: Project) => void
  onDelete: (project: Project) => void
}

// Sección "Mis proyectos" del administrador: encabezado, estados y listado.
function ProjectList({
  projects,
  loading,
  error,
  deletingId,
  onNew,
  onEdit,
  onDelete,
}: ProjectListProps) {
  return (
    <Card as="section" className="p-4 sm:p-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold">Mis proyectos</h3>
          <p className="mt-1 text-sm text-gray-400">
            Administra los proyectos de tu portafolio.
          </p>
        </div>

        <button
          onClick={onNew}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold transition hover:bg-violet-500 sm:w-fit sm:py-2"
        >
          <Plus size={17} />
          Nuevo proyecto
        </button>
      </div>

      {loading ? (
        <p className="py-12 text-center text-gray-400">
          Cargando proyectos...
        </p>
      ) : error ? (
        <p className="py-12 text-center text-red-400">
          {error}
        </p>
      ) : projects.length === 0 ? (
        <div className="py-12 text-center">
          <FolderKanban size={42} className="mx-auto text-gray-600" />
          <p className="mt-4 text-gray-400">
            Todavía no hay proyectos registrados.
          </p>
          <p className="mt-1 text-sm text-gray-600">
            Aquí aparecerán los proyectos que agregues.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              deleting={deletingId === project.id}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </Card>
  )
}

export default ProjectList

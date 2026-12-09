import { Pencil, Trash2 } from 'lucide-react'

import type { Project } from '../../../types/project'
import Card from '../../ui/Card'

interface ProjectCardProps {
  project: Project
  deleting: boolean
  onEdit: (project: Project) => void
  onDelete: (project: Project) => void
}

// Tarjeta de un proyecto en la lista del administrador.
function ProjectCard({ project, deleting, onEdit, onDelete }: ProjectCardProps) {
  return (
    <Card as="article" className="min-w-0 p-5">
      <h4 className="break-words font-bold">{project.title}</h4>

      <p className="mt-2 break-words text-sm text-gray-400">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="break-words rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs ${
            project.is_published
              ? 'bg-green-500/10 text-green-400'
              : 'bg-yellow-500/10 text-yellow-400'
          }`}
        >
          {project.is_published ? 'Publicado' : 'Borrador'}
        </span>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onEdit(project)}
            aria-label={`Editar ${project.title}`}
            title="Editar proyecto"
            className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-300"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(project)}
            disabled={deleting}
            aria-label={`Eliminar ${project.title}`}
            title="Eliminar proyecto"
            className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </Card>
  )
}

export default ProjectCard

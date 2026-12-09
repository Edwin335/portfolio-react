import { useEffect, useState } from 'react'

import type { Project, ProjectFormData } from '../types/project'
import { getProjects } from '../services/projectService'
import {
  deleteProjectWithImage,
  saveProjectWithImage,
} from '../services/projectActions'

// Estado y operaciones de los proyectos en el panel administrativo.
export function useAdminProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await getProjects()
        setProjects(data)
      } catch {
        setError('No fue posible cargar los proyectos.')
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  // Guarda el proyecto y actualiza la lista. Si falla, lanza el error.
  async function saveProject(
    data: ProjectFormData,
    existingProject: Project | null,
  ): Promise<void> {
    const savedProject = await saveProjectWithImage(data, existingProject)

    setProjects((current) =>
      existingProject
        ? current.map((project) =>
            project.id === savedProject.id ? savedProject : project,
          )
        : [savedProject, ...current],
    )
  }

  // Elimina el proyecto y lo quita de la lista. Si falla, lanza el error.
  async function removeProject(
    project: Project,
  ): Promise<{ imageDeleted: boolean }> {
    setDeletingId(project.id)

    try {
      const result = await deleteProjectWithImage(project)

      setProjects((current) =>
        current.filter((item) => item.id !== project.id),
      )

      return result
    } finally {
      setDeletingId(null)
    }
  }

  return { projects, loading, error, deletingId, saveProject, removeProject }
}

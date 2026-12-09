import type { Project, ProjectFormData, ProjectInput } from '../types/project'
import {
  createProject,
  deleteProject,
  deleteProjectImage,
  updateProject,
  uploadProjectImage,
} from './projectService'

// Datos del proyecto sin los campos propios del formulario
function toProjectInput(
  data: ProjectFormData,
  imageUrl: string | null,
): ProjectInput {
  return {
    title: data.title,
    description: data.description,
    technologies: data.technologies,
    github_url: data.github_url,
    demo_url: data.demo_url,
    is_published: data.is_published,
    image_url: imageUrl,
  }
}

// Crear o actualizar un proyecto gestionando su imagen.
// - Sube la imagen nueva antes de guardar.
// - Si el guardado falla, borra la imagen recién subida para no dejar archivos huérfanos.
// - Si se reemplaza o quita la imagen, borra la anterior solo después de guardar.
export async function saveProjectWithImage(
  data: ProjectFormData,
  existingProject: Project | null,
): Promise<Project> {
  let uploadedImageUrl: string | null = null

  try {
    if (data.imageFile) {
      uploadedImageUrl = await uploadProjectImage(data.imageFile)
    }

    if (!existingProject) {
      return await createProject(toProjectInput(data, uploadedImageUrl))
    }

    const oldImageUrl = existingProject.image_url

    const imageUrl = data.imageFile
      ? uploadedImageUrl
      : data.removeImage
        ? null
        : oldImageUrl

    const updatedProject = await updateProject(
      existingProject.id,
      toProjectInput(data, imageUrl),
    )

    if (oldImageUrl && (data.imageFile || data.removeImage)) {
      try {
        await deleteProjectImage(oldImageUrl)
      } catch {
        console.error('No fue posible eliminar la imagen anterior.')
      }
    }

    return updatedProject
  } catch (saveError) {
    if (uploadedImageUrl) {
      try {
        await deleteProjectImage(uploadedImageUrl)
      } catch {
        console.error('No fue posible limpiar la imagen recién subida.')
      }
    }

    throw saveError
  }
}

// Eliminar un proyecto y después su imagen.
// Lanza error si no se pudo borrar el proyecto.
// Devuelve imageDeleted = false si el proyecto se borró pero su imagen no.
export async function deleteProjectWithImage(
  project: Project,
): Promise<{ imageDeleted: boolean }> {
  await deleteProject(project.id)

  if (!project.image_url) return { imageDeleted: true }

  try {
    await deleteProjectImage(project.image_url)
    return { imageDeleted: true }
  } catch {
    return { imageDeleted: false }
  }
}

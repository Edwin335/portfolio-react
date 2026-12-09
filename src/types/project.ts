export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  github_url: string | null
  demo_url: string | null
  image_url: string | null
  is_published: boolean
  created_at: string
}

// Datos para crear o actualizar un proyecto (los genera la base de datos: id y created_at)
export type ProjectInput = Omit<Project, 'id' | 'created_at'>

// Datos que entrega el formulario de proyecto al guardar
export interface ProjectFormData extends Omit<ProjectInput, 'image_url'> {
  imageFile: File | null
  removeImage: boolean
}

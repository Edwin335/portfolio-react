
import { useEffect, useState, useMemo, type FormEvent, type ChangeEvent } from 'react'
import type { Project, ProjectFormData } from '../../../types/project'
import Button from '../../ui/Button'
import Field from '../../ui/Field'
import Input from '../../ui/Input'
import Select from '../../ui/Select'
import Textarea from '../../ui/Textarea'

interface ProjectFormProps {
  onCancel: () => void
  onSubmit: (project: ProjectFormData) => Promise<void>
  initialProject?: Project | null
}

export default function ProjectForm({
  onCancel,
  onSubmit,
  initialProject = null,
}: ProjectFormProps) {
  const [title, setTitle] = useState(initialProject?.title ?? '')
  const [description, setDescription] = useState(initialProject?.description ?? '')
  const [technologies, setTechnologies] = useState(
    initialProject?.technologies.join(', ') ?? '',
  )
  const [githubUrl, setGithubUrl] = useState(initialProject?.github_url ?? '')
  const [demoUrl, setDemoUrl] = useState(initialProject?.demo_url ?? '')
  const [isPublished, setIsPublished] = useState(
    String(initialProject?.is_published ?? false),
  )

  const [imageFile, setImageFile] = useState<File | null>(null)
  const [removeImage, setRemoveImage] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const previewUrl = useMemo(() => {
    if (!imageFile) return null

    return URL.createObjectURL(imageFile)
  }, [imageFile])

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  const currentImage = imageFile
    ? previewUrl
    : removeImage
      ? null
      : initialProject?.image_url ?? null

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) return

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

    if (!allowedTypes.includes(file.type)) {
      setError('Formato no permitido. Usa JPG, PNG o WEBP.')
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('La imagen no puede superar los 5 MB.')
      event.target.value = ''
      return
    }

    setError(null)
    setImageFile(file)
    setRemoveImage(false)
  }

  function handleRemoveImage() {
    if (imageFile) {
      setImageFile(null)
    } else {
      setRemoveImage(true)
    }

    setError(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        technologies: technologies
          .split(',')
          .map((technology) => technology.trim())
          .filter(Boolean),
        github_url: githubUrl.trim() || null,
        demo_url: demoUrl.trim() || null,
        is_published: isPublished === 'true',
        imageFile,
        removeImage,
      })
    } catch {
      setError('No se pudo guardar el proyecto. Inténtalo nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:items-center sm:p-4">
      <form
        onSubmit={handleSubmit}
        className="my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl space-y-5 overflow-y-auto rounded-2xl border border-white/10 bg-app-surface p-4 shadow-2xl sm:max-h-[90vh] sm:p-6"
      >
        <h3 className="text-xl font-bold">
          {initialProject ? 'Editar proyecto' : 'Nuevo proyecto'}
        </h3>

        <Field label="Título" id="title" variant="modal">
          <Input
            variant="modal"
            type="text"
            placeholder="Nombre del proyecto"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </Field>

        <Field label="Descripción" id="description" variant="modal">
          <Textarea
            variant="modal"
            placeholder="Describe tu proyecto"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
            rows={4}
            className="resize-y"
          />
        </Field>

        <Field label="Tecnologías" id="technologies" variant="modal">
          <Input
            variant="modal"
            type="text"
            placeholder="React, TypeScript, Supabase"
            value={technologies}
            onChange={(event) => setTechnologies(event.target.value)}
            required
          />
          <p className="mt-1 text-xs text-gray-500">
            Separa las tecnologías con comas.
          </p>
        </Field>

        <Field label="URL de GitHub" id="github_url" variant="modal">
          <Input
            variant="modal"
            type="url"
            placeholder="https://github.com/usuario/proyecto"
            value={githubUrl}
            onChange={(event) => setGithubUrl(event.target.value)}
          />
        </Field>

        <Field label="URL de demostración" id="demo_url" variant="modal">
          <Input
            variant="modal"
            type="url"
            placeholder="https://mi-proyecto.com"
            value={demoUrl}
            onChange={(event) => setDemoUrl(event.target.value)}
          />
        </Field>

        <Field label="Imagen del proyecto" id="project_image" variant="modal">
          <input
            id="project_image"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleImageChange}
            className="w-full text-sm text-gray-400 file:mr-4 file:rounded-lg file:border-0 file:bg-violet-600 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-violet-500"
          />

          <p className="mt-2 text-xs text-gray-500">
            Formatos JPG, PNG o WEBP. Tamaño máximo: 5 MB.
          </p>

          {currentImage && (
            <div className="mt-4">
              <img
                src={currentImage}
                alt="Vista previa del proyecto"
                className="h-48 w-full rounded-xl border border-white/10 object-cover"
              />

              <button
                type="button"
                onClick={handleRemoveImage}
                className="mt-2 text-sm text-red-400 hover:text-red-300"
              >
                Quitar imagen
              </button>
            </div>
          )}
        </Field>

        <Field label="Estado" id="is_published" variant="modal">
          <Select
            variant="modal"
            value={isPublished}
            onChange={(event) => setIsPublished(event.target.value)}
          >
            <option value="false">Borrador</option>
            <option value="true">Publicado</option>
          </Select>
        </Field>

        {error && (
          <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            size="md"
            onClick={onCancel}
            disabled={loading}
          >
            Cancelar
          </Button>

          <Button type="submit" size="md" disabled={loading}>
            {loading
              ? 'Guardando...'
              : initialProject
                ? 'Guardar cambios'
                : 'Guardar proyecto'}
          </Button>
        </div>
      </form>
    </div>
  )
}

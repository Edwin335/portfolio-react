import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Plus, Save } from 'lucide-react'

import {
  getPortfolioContent,
  updatePortfolioContent,
} from '../../../services/portfolioContentService'
import {
  deleteSkillIcons,
  uploadSkillIcon,
  validateSkillIcon,
} from '../../../services/skillIconService'
import {
  clearCategoryIcon,
  cleanCategories,
  createEmptyCategory,
  getUnusedIconPaths,
  setCategoryIcon,
} from '../../../lib/skillCategories'
import type { SkillCategory } from '../../../types/portfolioContent'
import Button from '../../ui/Button'
import Field from '../../ui/Field'
import Input from '../../ui/Input'
import Textarea from '../../ui/Textarea'
import SkillCategoryEditor from './SkillCategoryEditor'

type CategoryUpdater = (category: SkillCategory) => SkillCategory

function SkillsForm() {
  const [eyebrow, setEyebrow] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [categories, setCategories] = useState<SkillCategory[]>([])
  const [originalCategories, setOriginalCategories] = useState<SkillCategory[]>([])

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingCategory, setUploadingCategory] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    async function loadContent() {
      try {
        const content = await getPortfolioContent()

        setEyebrow(content.skills_eyebrow)
        setTitle(content.skills_title)
        setDescription(content.skills_description)
        setCategories(content.skills_categories)
        setOriginalCategories(content.skills_categories)
      } catch {
        setError('No fue posible cargar las habilidades.')
      } finally {
        setLoading(false)
      }
    }

    loadContent()
  }, [])

  function updateCategoryAt(index: number, updater: CategoryUpdater) {
    setCategories((current) =>
      current.map((category, i) => (i === index ? updater(category) : category)),
    )
  }

  function updateCategoryById(categoryId: string, updater: CategoryUpdater) {
    setCategories((current) =>
      current.map((category) =>
        category.id === categoryId ? updater(category) : category,
      ),
    )
  }

  function addCategory() {
    setCategories((current) => [...current, createEmptyCategory()])
  }

  function removeCategory(index: number) {
    setCategories((current) => current.filter((_, i) => i !== index))
  }

  async function handleIconUpload(
    categoryId: string,
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0]
    event.target.value = ''

    if (!file) return

    const validationError = validateSkillIcon(file)

    if (validationError) {
      setError(validationError)
      return
    }

    setError(null)
    setSuccess(false)
    setUploadingCategory(categoryId)

    try {
      const uploadedIcon = await uploadSkillIcon(categoryId, file)

      updateCategoryById(categoryId, (category) =>
        setCategoryIcon(category, uploadedIcon),
      )
    } catch {
      setError('No fue posible subir el ícono. Inténtalo nuevamente.')
    } finally {
      setUploadingCategory(null)
    }
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    try {
      const cleanedCategories = cleanCategories(categories)

      await updatePortfolioContent({
        skills_eyebrow: eyebrow,
        skills_title: title,
        skills_description: description,
        skills_categories: cleanedCategories,
      })

      // Borrar del almacenamiento los íconos que ya no se usan.
      try {
        await deleteSkillIcons(
          getUnusedIconPaths(originalCategories, cleanedCategories),
        )
      } catch (deleteError) {
        console.error('No se pudieron limpiar algunos íconos:', deleteError)
      }

      setCategories(cleanedCategories)
      setOriginalCategories(cleanedCategories)
      setSuccess(true)
    } catch {
      setError('No fue posible guardar las habilidades.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="py-8 text-center text-gray-400">Cargando habilidades...</p>
  }

  if (error && !title) {
    return <p className="py-8 text-center text-red-400">{error}</p>
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <h4 className="text-lg font-semibold">Sección Habilidades</h4>
        <p className="mt-1 text-sm text-gray-400">
          Administra las categorías, sus íconos y tecnologías de tu portafolio.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Texto superior">
          <Input
            value={eyebrow}
            onChange={(e) => setEyebrow(e.target.value)}
            required
          />
        </Field>

        <Field label="Título principal">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </Field>
      </div>

      <Field label="Descripción">
        <Textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </Field>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h5 className="font-semibold">Categorías y tecnologías</h5>
            <p className="mt-1 text-sm text-gray-400">
              Organiza las tecnologías y personaliza el ícono de cada categoría.
            </p>
          </div>

          <Button variant="outline" size="sm" onClick={addCategory}>
            <Plus size={16} />
            Agregar categoría
          </Button>
        </div>

        {categories.map((category, categoryIndex) => (
          <SkillCategoryEditor
            key={category.id}
            category={category}
            index={categoryIndex}
            uploading={uploadingCategory === category.id}
            iconActionsDisabled={uploadingCategory !== null || saving}
            onChange={(updater) => updateCategoryAt(categoryIndex, updater)}
            onRemove={() => removeCategory(categoryIndex)}
            onIconUpload={(e) => handleIconUpload(category.id, e)}
            onIconRemove={() => updateCategoryById(category.id, clearCategoryIcon)}
          />
        ))}
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      {success && (
        <p className="text-sm text-green-400">
          ¡Habilidades actualizadas correctamente!
        </p>
      )}

      <div className="flex justify-end border-t border-white/10 pt-5">
        <Button type="submit" disabled={saving || uploadingCategory !== null}>
          <Save size={17} />
          {saving ? 'Guardando...' : 'Guardar cambios'}
        </Button>
      </div>
    </form>
  )
}

export default SkillsForm

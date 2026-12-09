import type { ChangeEvent } from 'react'
import { ImagePlus, Plus, Trash2, X } from 'lucide-react'

import type { SkillCategory } from '../../../types/portfolioContent'
import {
  addTechnology,
  removeTechnology,
  setCategoryName,
  updateTechnology,
} from '../../../lib/skillCategories'
import Field from '../../ui/Field'
import Input from '../../ui/Input'
import Label from '../../ui/Label'

type CategoryUpdater = (category: SkillCategory) => SkillCategory

interface SkillCategoryEditorProps {
  category: SkillCategory
  index: number
  // Este ícono se está subiendo
  uploading: boolean
  // Bloquea los controles del ícono mientras se sube otro ícono o se guarda
  iconActionsDisabled: boolean
  onChange: (updater: CategoryUpdater) => void
  onRemove: () => void
  onIconUpload: (event: ChangeEvent<HTMLInputElement>) => void
  onIconRemove: () => void
}

// Editor de una categoría: nombre, ícono y tecnologías.
function SkillCategoryEditor({
  category,
  index,
  uploading,
  iconActionsDisabled,
  onChange,
  onRemove,
  onIconUpload,
  onIconRemove,
}: SkillCategoryEditorProps) {
  return (
    <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-gray-300">
          Categoría {index + 1}
        </span>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Eliminar categoría ${index + 1}`}
          className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
        >
          <Trash2 size={17} />
        </button>
      </div>

      <Field label="Nombre de la categoría">
        <Input
          value={category.category}
          onChange={(e) => {
            const name = e.target.value
            onChange((current) => setCategoryName(current, name))
          }}
          placeholder="Ej. Frontend"
          required
        />
      </Field>

      <div>
        <Label>Ícono de la categoría</Label>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex size-20 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            {category.icon_url ? (
              <img
                src={category.icon_url}
                alt={`Ícono de ${category.category || 'categoría'}`}
                className="size-12 object-contain"
              />
            ) : (
              <ImagePlus size={28} className="text-gray-500" />
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-violet-500/30 px-3 py-2 text-sm text-violet-300 transition hover:bg-violet-500/10">
              <ImagePlus size={16} />
              {uploading
                ? 'Subiendo...'
                : category.icon_url
                  ? 'Cambiar ícono'
                  : 'Subir PNG'}
              <input
                type="file"
                accept="image/png"
                className="hidden"
                disabled={iconActionsDisabled}
                onChange={onIconUpload}
              />
            </label>

            {category.icon_url && (
              <button
                type="button"
                onClick={onIconRemove}
                disabled={iconActionsDisabled}
                className="rounded-lg border border-red-500/20 px-3 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
              >
                Quitar ícono
              </button>
            )}
          </div>
        </div>

        <p className="mt-2 text-xs text-gray-500">
          PNG, máximo 1 MB. Recomendado: 256 × 256 píxeles, fondo transparente.
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Tecnologías</Label>

          <button
            type="button"
            onClick={() => onChange(addTechnology)}
            className="flex items-center gap-1 text-xs text-violet-300 hover:text-violet-200"
          >
            <Plus size={15} />
            Agregar
          </button>
        </div>

        {category.technologies.map((technology, technologyIndex) => (
          <div
            key={`${category.id}-${technologyIndex}`}
            className="flex items-center gap-2"
          >
            <Input
              value={technology}
              onChange={(e) => {
                const value = e.target.value
                onChange((current) =>
                  updateTechnology(current, technologyIndex, value),
                )
              }}
              placeholder="Ej. JavaScript"
            />

            <button
              type="button"
              onClick={() =>
                onChange((current) => removeTechnology(current, technologyIndex))
              }
              aria-label="Eliminar tecnología"
              className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <X size={18} />
            </button>
          </div>
        ))}

        {category.technologies.length === 0 && (
          <p className="text-xs text-gray-500">
            Todavía no hay tecnologías en esta categoría.
          </p>
        )}
      </div>
    </div>
  )
}

export default SkillCategoryEditor

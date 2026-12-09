
import { useEffect, useState } from 'react'
import { Plus, Trash2, Save } from 'lucide-react'
import {
  getPortfolioContent,
  updatePortfolioContent,
} from '../../../services/portfolioContentService'
import type { AboutCard } from '../../../types/portfolioContent'
import Button from '../../ui/Button'
import Field from '../../ui/Field'
import Input from '../../ui/Input'
import Textarea from '../../ui/Textarea'

function AboutForm() {
  const [eyebrow, setEyebrow] = useState('')
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [description, setDescription] = useState('')
  const [secondaryDescription, setSecondaryDescription] = useState('')
  const [cards, setCards] = useState<AboutCard[]>([])

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    async function loadContent() {
      try {
        const content = await getPortfolioContent()

        setEyebrow(content.about_eyebrow)
        setTitle(content.about_title)
        setSubtitle(content.about_subtitle)
        setDescription(content.about_description)
        setSecondaryDescription(content.about_secondary_description)
        setCards(content.about_cards)
      } catch {
        setError('No fue posible cargar el contenido.')
      } finally {
        setLoading(false)
      }
    }

    loadContent()
  }, [])

  function updateCard(
    index: number,
    field: keyof AboutCard,
    value: string
  ) {
    setCards((current) =>
      current.map((card, i) =>
        i === index ? { ...card, [field]: value } : card
      )
    )
  }

  function addCard() {
    setCards((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        title: '',
        description: '',
      },
    ])
  }

  function removeCard(index: number) {
    setCards((current) => current.filter((_, i) => i !== index))
  }

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    try {
      await updatePortfolioContent({
        about_eyebrow: eyebrow,
        about_title: title,
        about_subtitle: subtitle,
        about_description: description,
        about_secondary_description: secondaryDescription,
        about_cards: cards,
      })

      setSuccess(true)
    } catch {
      setError('No fue posible guardar los cambios. Inténtalo nuevamente.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="py-8 text-center text-gray-400">Cargando contenido...</p>
  }

  if (error && !title && !description) {
    return <p className="py-8 text-center text-red-400">{error}</p>
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <h4 className="text-lg font-semibold">Sección Conóceme</h4>
        <p className="mt-1 text-sm text-gray-400">
          Modifica los textos que aparecen en la sección Sobre mí.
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

      <Field label="Subtítulo">
        <Input
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          required
        />
      </Field>

      <Field label="Descripción principal">
        <Textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </Field>

      <Field label="Descripción secundaria">
        <Textarea
          rows={4}
          value={secondaryDescription}
          onChange={(e) => setSecondaryDescription(e.target.value)}
          required
        />
      </Field>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h5 className="font-semibold">Tarjetas informativas</h5>
            <p className="mt-1 text-sm text-gray-400">
              Edita, agrega o elimina tarjetas.
            </p>
          </div>

          <Button variant="outline" size="sm" onClick={addCard}>
            <Plus size={16} />
            Agregar tarjeta
          </Button>
        </div>

        {cards.map((card, index) => (
          <div
            key={card.id}
            className="space-y-4 rounded-xl border border-white/10 bg-white/[0.02] p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-300">
                Tarjeta {index + 1}
              </span>

              <button
                type="button"
                onClick={() => removeCard(index)}
                aria-label={`Eliminar tarjeta ${index + 1}`}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 size={17} />
              </button>
            </div>

            <Field label="Título">
              <Input
                value={card.title}
                onChange={(e) =>
                  updateCard(index, 'title', e.target.value)
                }
                required
              />
            </Field>

            <Field label="Descripción">
              <Textarea
                rows={2}
                value={card.description}
                onChange={(e) =>
                  updateCard(index, 'description', e.target.value)
                }
                required
              />
            </Field>
          </div>
        ))}
      </div>

      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}

      {success && (
        <p className="text-sm text-green-400">
          ¡Contenido actualizado correctamente!
        </p>
      )}

      <div className="flex justify-end border-t border-white/10 pt-5">
        <Button type="submit" disabled={saving}>
          <Save size={17} />
          {saving ? 'Guardando...' : 'Guardar cambios'}
        </Button>
      </div>
    </form>
  )
}

export default AboutForm

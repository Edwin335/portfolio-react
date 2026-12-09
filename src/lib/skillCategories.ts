import type { SkillCategory } from '../types/portfolioContent'

// Operaciones puras sobre categorías de habilidades.
// No modifican el objeto recibido: siempre devuelven uno nuevo.

export function createEmptyCategory(): SkillCategory {
  return {
    id: crypto.randomUUID(),
    category: '',
    technologies: [],
  }
}

export function setCategoryName(
  category: SkillCategory,
  name: string,
): SkillCategory {
  return { ...category, category: name }
}

export function addTechnology(category: SkillCategory): SkillCategory {
  return { ...category, technologies: [...category.technologies, ''] }
}

export function updateTechnology(
  category: SkillCategory,
  technologyIndex: number,
  value: string,
): SkillCategory {
  return {
    ...category,
    technologies: category.technologies.map((technology, index) =>
      index === technologyIndex ? value : technology,
    ),
  }
}

export function removeTechnology(
  category: SkillCategory,
  technologyIndex: number,
): SkillCategory {
  return {
    ...category,
    technologies: category.technologies.filter(
      (_, index) => index !== technologyIndex,
    ),
  }
}

export function setCategoryIcon(
  category: SkillCategory,
  icon: { path: string; publicUrl: string },
): SkillCategory {
  return { ...category, icon_url: icon.publicUrl, icon_path: icon.path }
}

export function clearCategoryIcon(category: SkillCategory): SkillCategory {
  return { ...category, icon_url: undefined, icon_path: undefined }
}

// Quita espacios sobrantes y tecnologías vacías antes de guardar.
export function cleanCategories(categories: SkillCategory[]): SkillCategory[] {
  return categories.map((category) => ({
    ...category,
    category: category.category.trim(),
    technologies: category.technologies
      .map((technology) => technology.trim())
      .filter(Boolean),
  }))
}

// Rutas de íconos que estaban guardados y ya no usa ninguna categoría.
export function getUnusedIconPaths(
  previous: SkillCategory[],
  current: SkillCategory[],
): string[] {
  const currentPaths = new Set(
    current
      .map((category) => category.icon_path)
      .filter((path): path is string => Boolean(path)),
  )

  return previous
    .map((category) => category.icon_path)
    .filter(
      (path): path is string =>
        typeof path === 'string' && !currentPaths.has(path),
    )
}

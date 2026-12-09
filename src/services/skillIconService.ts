import {
  STORAGE_BUCKETS,
  removeFiles,
  uploadFile,
  type UploadedFile,
} from './storageService'

const MAX_ICON_SIZE = 1024 * 1024 // 1 MB, igual que el límite del bucket

// Validar el archivo antes de subirlo. Devuelve el mensaje de error o null si es válido.
export function validateSkillIcon(file: File): string | null {
  if (file.type !== 'image/png') {
    return 'El ícono debe estar en formato PNG.'
  }

  if (file.size > MAX_ICON_SIZE) {
    return 'El ícono no puede superar 1 MB.'
  }

  return null
}

// Subir el ícono PNG de una categoría de habilidades
export async function uploadSkillIcon(
  categoryId: string,
  file: File,
): Promise<UploadedFile> {
  const filePath = `${categoryId}/${crypto.randomUUID()}.png`

  return uploadFile(STORAGE_BUCKETS.skillIcons, filePath, file, {
    contentType: 'image/png',
  })
}

// Eliminar íconos que ya no se usan
export async function deleteSkillIcons(paths: string[]): Promise<void> {
  await removeFiles(STORAGE_BUCKETS.skillIcons, paths)
}

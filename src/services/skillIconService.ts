import {
  STORAGE_BUCKETS,
  removeFiles,
  uploadFile,
  type UploadedFile,
} from './storageService'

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

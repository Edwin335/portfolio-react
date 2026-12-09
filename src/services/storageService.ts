import { supabase } from '../lib/supabase'

// Buckets de Supabase Storage usados por la aplicación.
export const STORAGE_BUCKETS = {
  projectImages: 'project-images',
  skillIcons: 'skill-icons',
} as const

export type StorageBucket =
  (typeof STORAGE_BUCKETS)[keyof typeof STORAGE_BUCKETS]

interface UploadOptions {
  contentType?: string
  cacheControl?: string
}

export interface UploadedFile {
  path: string
  publicUrl: string
}

// Obtener la URL pública de un archivo
export function getPublicUrl(bucket: StorageBucket, path: string): string {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path)

  return data.publicUrl
}

// Subir un archivo sin sobrescribir uno existente
export async function uploadFile(
  bucket: StorageBucket,
  path: string,
  file: File,
  options: UploadOptions = {},
): Promise<UploadedFile> {
  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    ...options,
    upsert: false,
  })

  if (error) throw error

  return { path, publicUrl: getPublicUrl(bucket, path) }
}

// Eliminar uno o varios archivos
export async function removeFiles(
  bucket: StorageBucket,
  paths: string[],
): Promise<void> {
  if (paths.length === 0) return

  const { error } = await supabase.storage.from(bucket).remove(paths)

  if (error) throw error
}

// Extraer la ruta interna de un archivo a partir de su URL pública
export function getPathFromPublicUrl(
  bucket: StorageBucket,
  publicUrl: string,
): string | null {
  const marker = `/storage/v1/object/public/${bucket}/`
  const encodedPath = publicUrl.split(marker)[1]

  return encodedPath ? decodeURIComponent(encodedPath) : null
}

// Estilos compartidos por los controles de formulario.
//  - panel: formularios de "Contenido del portafolio"
//  - modal: formulario de proyecto
//  - auth:  pantalla de inicio de sesión
export type FormVariant = 'panel' | 'modal' | 'auth'

const controlBase =
  'w-full rounded-lg border border-white/10 px-4 py-3 text-white outline-none focus:border-violet-500'

export const controlVariants: Record<FormVariant, string> = {
  panel: `${controlBase} bg-app-surface text-sm transition`,
  modal: `${controlBase} bg-app-bg transition`,
  auth: `${controlBase} bg-white/5`,
}

export const labelVariants: Record<FormVariant, string> = {
  panel: 'mb-2 block text-sm font-medium text-gray-300',
  modal: 'mb-2 block text-sm font-medium text-gray-300',
  auth: 'mb-2 block text-sm text-gray-300',
}

import type { ComponentProps } from 'react'

import { cn } from '../../lib/classNames'

type ButtonVariant = 'primary' | 'secondary' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg' | 'block'

interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
}

const baseClass = 'flex items-center justify-center gap-2 rounded-lg transition'

const variantClasses: Record<ButtonVariant, string> = {
  // Acción principal (guardar, iniciar sesión)
  primary:
    'bg-violet-600 font-semibold text-white hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50',
  // Acción secundaria (cancelar)
  secondary:
    'border border-white/10 font-medium text-gray-300 hover:bg-white/5 disabled:opacity-50',
  // Acción para agregar elementos
  outline: 'border border-violet-500/30 text-violet-300 hover:bg-violet-500/10',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-5 py-3 text-sm',
  block: 'w-full py-3',
}

function Button({
  variant = 'primary',
  size = 'lg',
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(baseClass, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    />
  )
}

export default Button

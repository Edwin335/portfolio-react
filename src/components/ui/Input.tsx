import type { ComponentProps } from 'react'

import { cn } from '../../lib/classNames'
import { useFieldId } from './fieldContext'
import { controlVariants, type FormVariant } from './formStyles'

interface InputProps extends ComponentProps<'input'> {
  variant?: FormVariant
}

function Input({ variant = 'panel', className, id, ...props }: InputProps) {
  const inputId = useFieldId(id)

  return (
    <input
      id={inputId}
      className={cn(controlVariants[variant], className)}
      {...props}
    />
  )
}

export default Input

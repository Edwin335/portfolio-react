import type { ComponentProps } from 'react'

import { cn } from '../../lib/classNames'
import { useFieldId } from './fieldContext'
import { controlVariants, type FormVariant } from './formStyles'

interface TextareaProps extends ComponentProps<'textarea'> {
  variant?: FormVariant
}

function Textarea({ variant = 'panel', className, id, ...props }: TextareaProps) {
  const textareaId = useFieldId(id)

  return (
    <textarea
      id={textareaId}
      className={cn(controlVariants[variant], className)}
      {...props}
    />
  )
}

export default Textarea

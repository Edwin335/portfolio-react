import type { ComponentProps } from 'react'

import { cn } from '../../lib/classNames'
import { useFieldId } from './fieldContext'
import { controlVariants, type FormVariant } from './formStyles'

interface SelectProps extends ComponentProps<'select'> {
  variant?: FormVariant
}

function Select({ variant = 'panel', className, id, ...props }: SelectProps) {
  const selectId = useFieldId(id)

  return (
    <select
      id={selectId}
      className={cn(controlVariants[variant], className)}
      {...props}
    />
  )
}

export default Select

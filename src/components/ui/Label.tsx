import type { ComponentProps } from 'react'

import { cn } from '../../lib/classNames'
import { labelVariants, type FormVariant } from './formStyles'

interface LabelProps extends ComponentProps<'label'> {
  variant?: FormVariant
}

function Label({ variant = 'panel', className, ...props }: LabelProps) {
  return <label className={cn(labelVariants[variant], className)} {...props} />
}

export default Label

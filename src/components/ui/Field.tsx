import { useId, type ReactNode } from 'react'

import Label from './Label'
import { FieldIdContext } from './fieldContext'
import type { FormVariant } from './formStyles'

interface FieldProps {
  label: ReactNode
  children: ReactNode
  id?: string
  variant?: FormVariant
  className?: string
}

// Etiqueta + control. El label queda asociado al Input/Textarea/Select que contiene.
function Field({ label, children, id, variant = 'panel', className }: FieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId

  return (
    <div className={className}>
      <Label htmlFor={fieldId} variant={variant}>
        {label}
      </Label>

      <FieldIdContext.Provider value={fieldId}>{children}</FieldIdContext.Provider>
    </div>
  )
}

export default Field

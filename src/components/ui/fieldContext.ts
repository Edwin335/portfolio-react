import { createContext, useContext } from 'react'

// Id que Field comparte con el control que contiene, para asociar label y campo.
export const FieldIdContext = createContext<string | undefined>(undefined)

export function useFieldId(explicitId?: string): string | undefined {
  const contextId = useContext(FieldIdContext)

  return explicitId ?? contextId
}

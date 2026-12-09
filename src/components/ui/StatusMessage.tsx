import type { ReactNode } from 'react'

import { cn } from '../../lib/classNames'

type Status = 'loading' | 'error'

interface StatusMessageProps {
  status: Status
  children: ReactNode
  className?: string
}

const statusClasses: Record<Status, string> = {
  loading: 'text-gray-400',
  error: 'text-red-400',
}

// Mensaje centrado para los estados de carga y de error de una sección.
function StatusMessage({ status, children, className }: StatusMessageProps) {
  return (
    <p className={cn('text-center', statusClasses[status], className)}>
      {children}
    </p>
  )
}

export default StatusMessage

import type { ComponentProps } from 'react'

import { cn } from '../../lib/classNames'

type CardElement = 'div' | 'section' | 'article'

type CardProps = ComponentProps<'div'> & {
  // Etiqueta HTML a usar, para mantener la semántica de cada caso
  as?: CardElement
}

// Panel con borde y fondo semitransparente del panel administrativo.
// El padding se define con className porque varía según el uso.
function Card({ as: Element = 'div', className, ...props }: CardProps) {
  return (
    <Element
      className={cn('rounded-xl border border-white/10 bg-white/[0.03]', className)}
      {...props}
    />
  )
}

export default Card

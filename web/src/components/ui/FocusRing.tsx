import { HTMLAttributes, forwardRef } from 'react'

export const FocusRing = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => (
    <div
      ref={ref}
      className={`focus-ring ${className}`}
      {...props}
    >
      {children}
    </div>
  )
)

FocusRing.displayName = 'FocusRing'

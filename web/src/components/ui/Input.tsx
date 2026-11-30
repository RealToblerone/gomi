import { forwardRef, InputHTMLAttributes } from 'react'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className = '', label, error, ...props }, ref) => (
    <div className="w-full">
      {label && <label className="block text-xs text-[var(--color-fg-muted)] mb-1">{label}</label>}
      <input
        ref={ref}
        className={`w-full rounded-[var(--radius-sm)] bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[var(--color-fg)] placeholder-[var(--color-fg-muted)] px-3 py-2 text-sm transition-colors duration-[120ms] focus-ring ${error ? 'border-[var(--color-danger)]' : ''} ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-[var(--color-danger)]">{error}</p>}
    </div>
  )
)

Input.displayName = 'Input'

import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

const VARIANT_STYLES: Record<Variant, string> = {
  primary: 'bg-act text-white hover:bg-ink/85',
  secondary: 'text-ink ring-1 ring-inset ring-ink/30 hover:ring-ink',
  ghost: 'text-muted hover:text-ink',
}

export function buttonClasses(variant: Variant = 'primary', className = '') {
  const base =
    'inline-flex items-center justify-center gap-2.5 rounded-md px-5 py-2.5 text-sm font-semibold ' +
    'transition-colors duration-150 ease-out active:translate-y-px ' +
    'disabled:pointer-events-none disabled:opacity-35'
  return `${base} ${VARIANT_STYLES[variant]} ${className}`
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={buttonClasses(variant, className)} {...props} />
}

/** A small keycap showing the keyboard shortcut for a button. Hidden on small screens. */
export function Kbd({ children, onDark = false }: { children: string; onDark?: boolean }) {
  return (
    <kbd
      className={`hidden rounded px-1.5 py-0.5 font-display text-[11px] font-semibold sm:inline ${
        onDark ? 'ring-1 ring-white/35' : 'ring-1 ring-ink/25'
      }`}
    >
      {children}
    </kbd>
  )
}

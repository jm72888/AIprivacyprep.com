import type { ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

export function SiteHeader() {
  const { pathname } = useLocation()
  const inPractice = pathname.startsWith('/practice') || pathname.startsWith('/quiz')
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `border-b-2 px-1.5 py-5 text-sm whitespace-nowrap transition-colors duration-150 sm:px-2 ${
      isActive ? 'border-pick text-ink' : 'border-transparent text-muted hover:text-ink'
    }`

  return (
    <header className="border-b border-ink/10">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="font-display text-lg font-semibold tracking-tight">
          <span className="sm:hidden">AIGP</span>
          <span className="hidden sm:inline">AI Governance Professional</span>{' '}
          <span className="font-normal text-muted">Prep</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-5">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/practice" className={() => navClass({ isActive: inPractice })}>
            Practice
          </NavLink>
          <NavLink to="/history" className={navClass}>
            History
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <p className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted sm:px-6">
        Unofficial practice questions. Not affiliated with or endorsed by the IAPP.
      </p>
    </footer>
  )
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { buttonClasses } from '../components/Button'
import { PASS_MARK } from '../components/DomainBreakdown'
import { PageShell } from '../components/SiteHeader'
import { localDataClient } from '../lib/localDataClient'
import type { Attempt } from '../lib/types'
import { useAigpDomains } from '../lib/useAigpDomains'

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export function HistoryPage() {
  const [attempts, setAttempts] = useState<Attempt[] | null>(null)
  const { domains } = useAigpDomains()

  useEffect(() => {
    localDataClient.listAttempts().then(setAttempts)
  }, [])

  function domainLabel(attempt: Attempt) {
    if (domains.length > 0 && attempt.domainIds.length >= domains.length) return 'All five domains'
    const names = attempt.domainIds.map((id) => domains.find((d) => d.id === id)?.name).filter(Boolean)
    return names.length > 0 ? names.join(', ') : `${attempt.domainIds.length} domains`
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-4xl sm:text-5xl">Practice history</h1>
        <p className="mt-3 text-muted">Every quiz you finish, newest first. Saved in this browser only.</p>

        {attempts?.length === 0 && (
          <div className="mt-10 border-t border-line pt-8">
            <h2 className="text-xl">No quizzes yet</h2>
            <p className="mt-1 text-muted">Finish a quiz and your score shows up here.</p>
            <Link to="/practice" className={buttonClasses('primary', 'mt-6')}>
              Start practicing
            </Link>
          </div>
        )}

        {attempts && attempts.length > 0 && (
          <ul className="mt-10 border-b border-line">
            {attempts.map((attempt) => {
              const correct = attempt.answers.filter((a) => a.correct).length
              const total = attempt.answers.length
              const pct = total > 0 ? Math.round((correct / total) * 100) : 0
              return (
                <li key={attempt.id} className="flex items-center gap-6 border-t border-line py-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate">{domainLabel(attempt)}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {dateFormat.format(new Date(attempt.finishedAt))}
                      <span className="mx-2" aria-hidden="true">
                        &middot;
                      </span>
                      <span className="tabular-nums">
                        {correct} of {total}
                      </span>
                    </p>
                  </div>
                  <span
                    className={`font-display text-2xl font-medium tabular-nums ${
                      pct >= PASS_MARK ? 'text-good' : 'text-bad'
                    }`}
                  >
                    {pct}%
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </PageShell>
  )
}

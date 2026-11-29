import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { DomainBreakdown, PASS_MARK } from '../components/DomainBreakdown'
import { buttonClasses } from '../components/Button'
import { PageShell } from '../components/SiteHeader'
import { AIGP_RUN_PATH } from '../data/certifications'
import { localDataClient } from '../lib/localDataClient'
import type { Attempt, Domain, DomainScore } from '../lib/types'

interface LocationState {
  attempt?: Attempt
}

const pctOf = (s: DomainScore) => (s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0)

export function ResultsPage() {
  const { certId = '' } = useParams()
  const location = useLocation()
  const attempt = (location.state as LocationState | null)?.attempt
  const [scores, setScores] = useState<DomainScore[]>([])

  useEffect(() => {
    if (!attempt) return
    localDataClient.listDomains(certId).then((domains: Domain[]) => {
      setScores(localDataClient.scoreByDomain(attempt, domains))
    })
  }, [attempt, certId])

  if (!attempt) {
    return (
      <PageShell>
        <div className="mx-auto max-w-xl px-4 py-20 sm:px-6">
          <h1 className="text-2xl">No results to show</h1>
          <p className="mt-2 text-muted">Finish a quiz and your score for each domain shows up here.</p>
          <Link to="/practice" className={buttonClasses('primary', 'mt-6')}>
            Start practicing
          </Link>
        </div>
      </PageShell>
    )
  }

  const correct = attempt.answers.filter((a) => a.correct).length
  const total = attempt.answers.length
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0

  const weakest = [...scores].filter((s) => pctOf(s) < PASS_MARK).sort((a, b) => pctOf(a) - pctOf(b))[0]

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-sm text-muted">Your score</p>
        <p className="mt-1 flex items-baseline justify-between gap-6 border-b border-ink/10 pb-4 font-display text-3xl font-semibold tabular-nums">
          <span>
            {correct} of {total} correct
          </span>
          <span className={pct >= PASS_MARK ? 'text-good' : 'text-bad'}>{pct}%</span>
        </p>

        <h1 className="mt-10 text-2xl sm:text-3xl">
          {weakest ? `Work on ${weakest.domainName} next` : `Every domain at ${PASS_MARK}% or better`}
        </h1>
        <p className="mt-2 max-w-xl leading-relaxed text-muted">
          {weakest && scores.length > 1
            ? `You got ${weakest.correct} of ${weakest.total} there, your lowest in this quiz. Practicing just that domain is the quickest way to improve.`
            : weakest
              ? 'Practice it again to get questions you haven’t answered yet.'
              : 'Practice again to keep it that way. You’ll get questions you haven’t answered yet.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {weakest ? (
            <Link
              to={AIGP_RUN_PATH}
              state={{ domainIds: [weakest.domainId] }}
              className={buttonClasses('primary', 'px-6 py-3 text-base')}
            >
              Practice {weakest.domainName}
            </Link>
          ) : (
            <Link
              to={AIGP_RUN_PATH}
              state={{ domainIds: attempt.domainIds }}
              className={buttonClasses('primary', 'px-6 py-3 text-base')}
            >
              Practice again
            </Link>
          )}
          <Link to="/practice" className={buttonClasses('secondary', 'px-6 py-3 text-base')}>
            Choose domains
          </Link>
        </div>

        <h2 className="mt-14 text-xl">By domain</h2>
        <div className="mt-5">
          <DomainBreakdown scores={scores} />
        </div>

        <p className="mt-10 text-sm text-muted">
          This quiz is saved in your{' '}
          <Link to="/history" className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
            history
          </Link>
          .
        </p>
      </div>
    </PageShell>
  )
}

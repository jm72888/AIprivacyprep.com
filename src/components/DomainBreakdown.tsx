import type { DomainScore } from '../lib/types'

/** The share of correct answers the site treats as "solid" for a domain. */
export const PASS_MARK = 70

/** Reference marks drawn on each domain bar. */
const MARKERS = [25, 50, 75]

export function DomainBreakdown({ scores }: { scores: DomainScore[] }) {
  return (
    <ul className="border-b border-line">
      {scores.map((score) => {
        const pct = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0
        const below = pct < PASS_MARK
        return (
          <li key={score.domainId} className="border-t border-line py-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="min-w-0 truncate">{score.domainName}</span>
              <span className="shrink-0 text-sm tabular-nums text-muted">
                {score.correct} of {score.total}
                <span className={`ml-3 inline-block w-10 text-right font-semibold ${below ? 'text-bad' : 'text-good'}`}>
                  {pct}%
                </span>
              </span>
            </div>
            <div className="relative mt-3 h-1.5 rounded-full bg-line">
              <div
                className={`h-full rounded-full ${below ? 'bg-bad' : 'bg-good'}`}
                style={{ width: `${pct}%` }}
              />
              {MARKERS.map((m) => (
                <div
                  key={m}
                  className="absolute -inset-y-1 w-px bg-ink/35"
                  style={{ left: `${m}%` }}
                  aria-hidden="true"
                />
              ))}
            </div>
            <div className="relative mt-1.5 h-4 text-[11px] text-muted tabular-nums" aria-hidden="true">
              {MARKERS.map((m) => (
                <span key={m} className="absolute -translate-x-1/2" style={{ left: `${m}%` }}>
                  {m}%
                </span>
              ))}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

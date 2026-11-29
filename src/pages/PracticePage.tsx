import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { Check } from '../components/icons'
import { PageShell } from '../components/SiteHeader'
import { AIGP_RUN_PATH } from '../data/certifications'
import { localDataClient, QUESTIONS_PER_DOMAIN } from '../lib/localDataClient'
import { useAigpDomains } from '../lib/useAigpDomains'

const DOMAIN_SUMMARIES: Record<string, string> = {
  'aigp-foundations': 'How AI systems are built and used: training and inference, model types, and how they fail.',
  'aigp-risks': 'Harms to people, groups and society, from bias and discrimination to privacy and safety.',
  'aigp-lifecycle': 'Governance checkpoints from design and data sourcing through testing, deployment and monitoring.',
  'aigp-law': 'The EU AI Act, existing privacy and anti-discrimination law, and frameworks like the NIST AI RMF and ISO/IEC 42001.',
  'aigp-governance': 'Running an AI governance program: roles, policies, impact assessments and ongoing risk management.',
}

export function PracticePage() {
  const { domains } = useAigpDomains()
  const navigate = useNavigate()
  const requested = (useLocation().state as { domainIds?: string[] } | null)?.domainIds
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const progress = useMemo(() => localDataClient.getRoundProgress('aigp'), [])

  // Start with every domain ticked, unless a link asked for specific ones.
  useEffect(() => {
    if (domains.length === 0) return
    const asked = domains.filter((d) => requested?.includes(d.id))
    setSelected(new Set((asked.length > 0 ? asked : domains).map((d) => d.id)))
    // Only on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [domains])

  const allSelected = selected.size === domains.length && domains.length > 0

  function toggle(domainId: string) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(domainId)) next.delete(domainId)
      else next.add(domainId)
      return next
    })
  }

  function start() {
    const domainIds = domains.filter((d) => selected.has(d.id)).map((d) => d.id)
    navigate(AIGP_RUN_PATH, { state: { domainIds } })
  }

  const questionCount = selected.size * QUESTIONS_PER_DOMAIN

  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 sm:pt-16">
        <h1 className="text-4xl sm:text-5xl">Practice by domain</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Choose the domains you want to work on. You get {QUESTIONS_PER_DOMAIN} questions per domain, starting
          with ones you haven&apos;t answered yet.
        </p>

        <div className="mt-10 flex items-baseline justify-between gap-4">
          <h2 className="text-sm font-semibold font-sans tracking-normal text-muted">The five exam domains</h2>
          <button
            type="button"
            onClick={() => setSelected(allSelected ? new Set() : new Set(domains.map((d) => d.id)))}
            className="text-sm font-semibold text-pick hover:text-ink"
          >
            {allSelected ? 'Clear all' : 'Select all'}
          </button>
        </div>

        <ul className="mt-3 border-b border-line">
          {domains.map((domain) => {
            const checked = selected.has(domain.id)
            const round = progress[domain.id]
            return (
              <li key={domain.id} className="border-t border-line">
                <label className="group flex cursor-pointer gap-4 py-5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-pick sm:gap-5">
                  <input type="checkbox" checked={checked} onChange={() => toggle(domain.id)} className="sr-only" />
                  <span
                    aria-hidden="true"
                    className={`mt-1 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[5px] border-2 transition-colors duration-150 ${
                      checked ? 'border-pick bg-pick text-white' : 'border-ink/30 group-hover:border-ink/60'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted">Domain {domain.order}</span>
                    <span className="mt-0.5 block font-display text-xl font-medium tracking-tight">{domain.name}</span>
                    <span className="mt-1 block max-w-xl leading-relaxed text-muted">{DOMAIN_SUMMARIES[domain.id]}</span>
                  </span>
                  {round && (
                    <span className="hidden shrink-0 pt-6 text-right text-sm text-muted tabular-nums sm:block">
                      {round.answered} of {round.total}
                      <span className="block">answered</span>
                    </span>
                  )}
                </label>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="sticky bottom-0 mt-8 border-t border-ink/10 bg-sky">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <p className="text-sm text-muted tabular-nums">
            {selected.size === 0
              ? 'Choose at least one domain'
              : `${selected.size} ${selected.size === 1 ? 'domain' : 'domains'}, ${questionCount} questions`}
          </p>
          <Button disabled={selected.size === 0} onClick={start} className="px-6 py-3 text-base">
            Start practice
          </Button>
        </div>
      </div>
    </PageShell>
  )
}

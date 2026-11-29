import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { buttonClasses } from '../components/Button'
import { QuestionDeck } from '../components/QuestionDeck'
import { PageShell } from '../components/SiteHeader'
import { weeklyDevelopments } from '../data/developments'
import { localDataClient } from '../lib/localDataClient'
import type { Question } from '../lib/types'
import { useAigpDomains } from '../lib/useAigpDomains'

const SAMPLE_QUESTION_ID = 'aigp-lifecycle-40'

const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

// Checked against store.iapp.org on 2026-11-29. Update the date in the copy when these change.
const COSTS = [
  { label: 'AIGP exam fee', value: '$649 to $799', note: 'IAPP members pay the lower price' },
  { label: 'IAPP professional membership', value: '$295', note: 'Per year' },
  { label: 'Official AIGP training', value: '$1,195 to $1,745', note: 'Self-paced online to live online' },
]

function SampleCard() {
  const navigate = useNavigate()
  const { domains } = useAigpDomains()
  const [question, setQuestion] = useState<Question | null>(null)
  const [submittedIndex, setSubmittedIndex] = useState<number | null>(null)

  useEffect(() => {
    localDataClient.getQuestions('aigp', []).then((all) => {
      setQuestion(all.find((q) => q.id === SAMPLE_QUESTION_ID) ?? all[0] ?? null)
    })
  }, [])

  if (!question) return <div className="min-h-[32rem]" />

  return (
    <QuestionDeck
      question={question}
      cardsBehind={2}
      topLeft={domains.find((d) => d.id === question.domainId)?.name}
      topRight="Sample question"
      submittedIndex={submittedIndex}
      onSubmit={setSubmittedIndex}
      onNext={() => navigate('/practice')}
      nextLabel="Keep practicing"
    />
  )
}

function Costs() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="text-3xl sm:text-4xl">What the AIGP costs</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
          Find your weak domains here for free, then decide what training is worth paying for.
        </p>

        <dl className="mt-10 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {COSTS.map((cost) => (
            <div key={cost.label} className="border-b border-line py-6 sm:pr-6 lg:border-b-0">
              <dt className="text-sm text-muted">{cost.label}</dt>
              <dd className="mt-2 font-display text-2xl font-medium tabular-nums">{cost.value}</dd>
              <dd className="mt-1 text-sm text-muted">{cost.note}</dd>
            </div>
          ))}
          <div className="py-6">
            <dt className="text-sm text-muted">Practice questions here</dt>
            <dd className="mt-2 font-display text-2xl font-medium">Free</dd>
            <dd className="mt-1 text-sm text-muted">No account needed</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm text-muted">
          Prices from the{' '}
          <a
            href="https://store.iapp.org/aigp-exam/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink"
          >
            IAPP store
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{' '}
          in US dollars, November 2026.
        </p>
      </div>
    </section>
  )
}

// Hidden for now (owner, 2026-11-29); exported so it stays type-checked.
export function LatestDevelopments() {
  const week = weeklyDevelopments[0]
  if (!week) return null
  const items = week.items.slice(0, 4)

  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl">In AI governance this week</h2>
          <Link
            to="/developments"
            className="font-semibold underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink"
          >
            All developments
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {items.map((item) => (
            <li key={item.url} className="border-t border-line py-5">
              <p className="text-sm text-muted">
                <span className="font-semibold text-ink">{item.category}</span>
                <span className="mx-2" aria-hidden="true">
                  &middot;
                </span>
                {item.region}, {shortDate.format(new Date(`${item.publishedDate}T00:00:00Z`))}
              </p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block font-display text-lg font-medium leading-snug hover:underline hover:decoration-line hover:underline-offset-4"
              >
                {item.title}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function HomePage() {
  const { totalQuestions } = useAigpDomains()

  return (
    <PageShell>
      <section>
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pb-20 lg:pt-16">
          <h1 className="max-w-5xl text-[2.5rem] leading-[1.06] sm:text-[3.5rem]">
            AIGP practice questions, with the reasoning behind every answer
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
            {totalQuestions > 0 ? `${totalQuestions} questions` : 'Questions'} across the five domains of the IAPP AI
            Governance Professional exam. Free, and you don&apos;t need an account.
          </p>

          <div className="mt-12 grid items-start gap-10 lg:mt-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <SampleCard />
            <div className="lg:pt-8">
              <h2 className="text-2xl">Try one before you start</h2>
              <p className="mt-3 leading-relaxed text-muted">
                Pick an answer and check it. You&apos;ll see which one is right and why it&apos;s right, the same as
                every question in the practice sets.
              </p>
              <p className="mt-3 leading-relaxed text-muted">
                On a keyboard, press A to D to pick and Enter to check.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link to="/practice" className={buttonClasses('primary', 'px-6 py-3 text-base')}>
                  Start practicing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Costs />
      {/* Developments are hidden for now (owner, 2026-11-29). Add <LatestDevelopments /> back here to show them. */}
    </PageShell>
  )
}

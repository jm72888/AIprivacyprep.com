import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Question } from '../lib/types'
import { Button, Kbd } from './Button'

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']
const LEAVE_MS = 200

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * The signature element: the question is the top card of a deck.
 * Cards left in the run peek out underneath (up to two edges), so the stack
 * shrinks as you go. Keyboard: A to D (or 1 to 4) picks, Enter checks and moves on.
 *
 * Mount it with `key={question.id}` so each question gets a fresh card.
 */
export function QuestionDeck({
  question,
  cardsBehind,
  topLeft,
  topRight,
  srLabel,
  submittedIndex,
  onSubmit,
  onNext,
  nextLabel,
  secondaryAction,
}: {
  question: Question
  cardsBehind: number
  topLeft: ReactNode
  topRight?: ReactNode
  srLabel?: string
  submittedIndex: number | null
  onSubmit: (choiceIndex: number) => void
  onNext: () => void
  nextLabel: string
  secondaryAction?: ReactNode
}) {
  const [pendingIndex, setPendingIndex] = useState<number | null>(null)
  const [leaving, setLeaving] = useState(false)
  const cardRef = useRef<HTMLElement>(null)
  const submitted = submittedIndex !== null
  const pickedRight = submitted && submittedIndex === question.correctIndex

  function check() {
    if (!submitted && pendingIndex !== null) onSubmit(pendingIndex)
  }

  function next() {
    if (leaving) return
    if (prefersReducedMotion()) {
      onNext()
      return
    }
    setLeaving(true)
    window.setTimeout(onNext, LEAVE_MS)
  }

  // Keep the latest handlers for the keyboard listener without re-binding it.
  const actions = useRef({ check, next, submitted })
  useEffect(() => {
    actions.current = { check, next, submitted }
  })

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as HTMLElement
      if (target.closest('input, textarea, select, a')) return

      const key = e.key.toLowerCase()
      const letterIndex = 'abcdef'.indexOf(key)
      const numberIndex = '123456'.indexOf(key)
      const choiceIndex = key.length === 1 ? (letterIndex >= 0 ? letterIndex : numberIndex) : -1
      if (choiceIndex >= 0 && choiceIndex < question.choices.length && !actions.current.submitted) {
        setPendingIndex(choiceIndex)
        return
      }

      // Enter only when focus is on the page or inside the card, so it never
      // doubles up with a focused button outside the card.
      if (e.key === 'Enter' && (target === document.body || cardRef.current?.contains(target))) {
        e.preventDefault()
        if (actions.current.submitted) actions.current.next()
        else actions.current.check()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [question.choices.length])

  const edges = Math.min(2, Math.max(0, cardsBehind))

  return (
    <div>
      <div className="relative pb-5">
        {edges >= 2 && (
          <div aria-hidden="true" className="absolute inset-x-8 top-5 bottom-0 rounded-xl border border-line bg-surface" />
        )}
        {edges >= 1 && (
          <div aria-hidden="true" className="absolute inset-x-4 top-2.5 bottom-2.5 rounded-xl border border-line bg-surface" />
        )}

        <article
          ref={cardRef}
          className="relative rounded-xl border border-line bg-surface p-5 shadow-card sm:p-8"
          style={{
            animation: leaving
              ? `card-leave ${LEAVE_MS}ms ease-in forwards`
              : 'card-rise 280ms cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
        >
          <div className="flex items-baseline justify-between gap-4 text-sm text-muted">
            <span className="truncate">{topLeft}</span>
            {topRight && <span className="shrink-0 tabular-nums">{topRight}</span>}
          </div>
          {srLabel && <p className="sr-only">{srLabel}</p>}

          <h2 className="mt-4 font-sans text-xl font-medium leading-snug tracking-normal sm:text-[1.375rem]">
            {question.prompt}
          </h2>

          <div className="mt-6 flex flex-col gap-2">
            {question.choices.map((choice, choiceIndex) => {
              const isCorrect = choiceIndex === question.correctIndex
              const isPicked = choiceIndex === submittedIndex
              const isPending = choiceIndex === pendingIndex

              let row = 'border-line hover:border-ink/40'
              let key = 'border-line border-b-2 text-muted'
              let tag: ReactNode = null
              if (submitted && isCorrect) {
                row = 'border-good ring-1 ring-good'
                key = 'border-good bg-good text-white'
                tag = <span className="text-good">{isPicked ? 'Your pick' : 'Correct'}</span>
              } else if (submitted && isPicked) {
                row = 'border-bad ring-1 ring-bad'
                key = 'border-bad bg-bad text-white'
                tag = <span className="text-bad">Your pick</span>
              } else if (submitted) {
                row = 'border-line text-muted'
              } else if (isPending) {
                row = 'border-pick ring-1 ring-pick'
                key = 'border-pick bg-pick text-white'
              }

              return (
                <button
                  key={choiceIndex}
                  type="button"
                  disabled={submitted}
                  aria-pressed={!submitted ? isPending : undefined}
                  onClick={() => setPendingIndex(choiceIndex)}
                  className={`flex w-full items-center gap-3.5 rounded-lg border px-3.5 py-3 text-left transition-[border-color,box-shadow] duration-150 disabled:cursor-default ${row}`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-display text-xs font-semibold transition-colors duration-150 ${key}`}
                  >
                    {LETTERS[choiceIndex]}
                  </span>
                  <span className="min-w-0 flex-1 leading-snug">{choice}</span>
                  {tag && <span className="shrink-0 text-sm font-semibold">{tag}</span>}
                </button>
              )
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <div>{secondaryAction}</div>
            <div className="flex items-center gap-4">
              {submitted ? (
                <Button onClick={next}>
                  {nextLabel}
                  <Kbd onDark>Enter</Kbd>
                </Button>
              ) : (
                <Button disabled={pendingIndex === null} onClick={check}>
                  Check answer
                  <Kbd onDark>Enter</Kbd>
                </Button>
              )}
            </div>
          </div>

          <div aria-live="polite">
            {submitted && (
              <div className="mt-6 border-t border-line pt-5" style={{ animation: 'card-rise 220ms ease-out' }}>
                <p className={`font-semibold ${pickedRight ? 'text-good' : 'text-ink'}`}>
                  {pickedRight
                    ? `${LETTERS[question.correctIndex]} is right.`
                    : `The answer is ${LETTERS[question.correctIndex]}.`}
                </p>
                <p className="mt-1.5 leading-relaxed text-ink/85">{question.explanation}</p>
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  )
}

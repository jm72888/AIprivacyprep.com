import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { buttonClasses } from '../components/Button'
import { QuestionDeck } from '../components/QuestionDeck'
import { PageShell } from '../components/SiteHeader'
import { localDataClient } from '../lib/localDataClient'
import type { Attempt, AttemptAnswer, Domain, Question } from '../lib/types'

interface LocationState {
  domainIds?: string[]
}

export function QuizPage() {
  const { certId = '' } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const domainIds = (location.state as LocationState | null)?.domainIds ?? []

  const [questions, setQuestions] = useState<Question[] | null>(null)
  const [domains, setDomains] = useState<Domain[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [submittedIndex, setSubmittedIndex] = useState<number | null>(null)
  const [answers, setAnswers] = useState<AttemptAnswer[]>([])
  const [startedAt] = useState(() => new Date().toISOString())

  useEffect(() => {
    if (domainIds.length === 0) {
      navigate('/practice', { replace: true })
      return
    }
    Promise.all([localDataClient.drawQuestions(certId, domainIds), localDataClient.listDomains(certId)]).then(
      ([questionList, domainList]) => {
        setQuestions(questionList)
        setDomains(domainList)
      },
    )
    // domainIds comes from navigation state and is stable for this page visit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [certId])

  if (!questions) return null

  if (questions.length === 0) {
    return (
      <PageShell>
        <div className="mx-auto max-w-xl px-4 py-20 sm:px-6">
          <h1 className="text-2xl">No questions left in those domains</h1>
          <p className="mt-2 text-muted">Choose different domains on the practice page.</p>
          <Link to="/practice" className={buttonClasses('primary', 'mt-6')}>
            Back to practice
          </Link>
        </div>
      </PageShell>
    )
  }

  const current = questions[currentIndex]
  const currentDomain = domains.find((d) => d.id === current.domainId)
  const isLast = currentIndex + 1 === questions.length
  const left = questions.length - currentIndex

  function handleSubmit(choiceIndex: number) {
    if (submittedIndex !== null) return
    setSubmittedIndex(choiceIndex)
    localDataClient.markSeen(current)
    setAnswers((prev) => [
      ...prev,
      {
        questionId: current.id,
        domainId: current.domainId,
        selectedIndex: choiceIndex,
        correct: choiceIndex === current.correctIndex,
      },
    ])
  }

  function handleNext() {
    if (!isLast) {
      setCurrentIndex((i) => i + 1)
      setSubmittedIndex(null)
      return
    }
    const attempt: Attempt = {
      id: crypto.randomUUID(),
      certificationId: certId,
      domainIds,
      startedAt,
      finishedAt: new Date().toISOString(),
      answers,
    }
    localDataClient.saveAttempt(attempt)
    navigate(`/quiz/${certId}/results`, { state: { attempt } })
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
        <QuestionDeck
          key={current.id}
          question={current}
          cardsBehind={questions.length - currentIndex - 1}
          topLeft={currentDomain?.name}
          topRight={left === 1 ? 'Last question' : `${left} questions left`}
          srLabel={`Question ${currentIndex + 1} of ${questions.length}`}
          submittedIndex={submittedIndex}
          onSubmit={handleSubmit}
          onNext={handleNext}
          nextLabel={isLast ? 'See results' : 'Next question'}
          secondaryAction={
            <Link to="/practice" className={buttonClasses('ghost', 'px-0')}>
              Change domains
            </Link>
          }
        />
      </div>
    </PageShell>
  )
}

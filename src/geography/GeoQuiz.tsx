import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { QuizQuestion } from './quiz'
import { Octopus } from '../scene/Octopus'

const QUESTION_SECONDS = 30

type Phase = 'intro' | 'quiz' | 'done'

export function GeoFrame({
  backTo,
  hero = false,
  children,
}: {
  backTo: string
  hero?: boolean
  children: ReactNode
}) {
  useEffect(() => {
    document.body.dataset.geo = '1'
    return () => {
      delete document.body.dataset.geo
    }
  }, [])

  return (
    <div className={`page geo-quiz${hero ? ' geo-quiz--hero' : ''}`}>
      <Link to={backTo} className="back-link">
        Назад
      </Link>
      {hero ? (
        <Octopus variant="logo" className="geo-quiz__mascot geo-quiz__mascot--hero" />
      ) : (
        <header className="geo-quiz__header">
          <Octopus variant="logo" className="geo-quiz__mascot" />
        </header>
      )}
      {children}
    </div>
  )
}

type QuizRoundProps = {
  backTo: string
  title: string
  lead: string
  createQuestions: () => QuizQuestion[]
  renderQuestion: (question: QuizQuestion) => ReactNode
  compactOptions?: boolean
}

export function QuizRound({
  backTo,
  title,
  lead,
  createQuestions,
  renderQuestion,
  compactOptions = false,
}: QuizRoundProps) {
  const [phase, setPhase] = useState<Phase>('intro')
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [timedOut, setTimedOut] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_SECONDS)
  const [correctCount, setCorrectCount] = useState(0)

  const question = questions[index]
  const revealed = picked !== null || timedOut
  const timeLow = secondsLeft <= 10

  useEffect(() => {
    if (phase !== 'quiz' || revealed) return
    if (secondsLeft <= 0) {
      setTimedOut(true)
      return
    }
    const timer = window.setTimeout(() => {
      setSecondsLeft((value) => value - 1)
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [phase, revealed, secondsLeft, index])

  function startGame() {
    setQuestions(createQuestions())
    setIndex(0)
    setPicked(null)
    setTimedOut(false)
    setSecondsLeft(QUESTION_SECONDS)
    setCorrectCount(0)
    setPhase('quiz')
  }

  function choose(option: string) {
    if (!question || revealed || secondsLeft <= 0) return
    setPicked(option)
    if (option === question.answer) {
      setCorrectCount((count) => count + 1)
    }
  }

  function nextQuestion() {
    if (index + 1 >= questions.length) {
      setPhase('done')
      setPicked(null)
      setTimedOut(false)
      return
    }
    setIndex((value) => value + 1)
    setPicked(null)
    setTimedOut(false)
    setSecondsLeft(QUESTION_SECONDS)
  }

  return (
    <GeoFrame backTo={backTo} hero={phase !== 'quiz'}>
      {phase === 'intro' && (
        <section className="sheet geo-quiz__card">
          <p className="geo-quiz__eyebrow">География</p>
          <h1 className="geo-quiz__title">{title}</h1>
          <p className="geo-quiz__lead">{lead}</p>
          <button type="button" className="geo-quiz__primary" onClick={startGame}>
            Начать
          </button>
        </section>
      )}

      {phase === 'quiz' && question && (
        <section className="sheet geo-quiz__card geo-quiz__card--play">
          <div className="geo-quiz__progress">
            <span>
              {index + 1} / {questions.length}
            </span>
            <span className={`geo-quiz__time${timeLow ? ' geo-quiz__time--low' : ''}`}>
              {secondsLeft}
            </span>
            <span>Верно: {correctCount}</span>
          </div>
          <div className="geo-quiz__timer" aria-hidden>
            <div
              className={`geo-quiz__timer-fill${timeLow ? ' geo-quiz__timer-fill--low' : ''}`}
              style={{ width: `${(secondsLeft / QUESTION_SECONDS) * 100}%` }}
            />
          </div>
          <div className={`geo-quiz__prompt${compactOptions ? ' geo-quiz__prompt--shape' : ''}`}>
            {renderQuestion(question)}
          </div>
          <div className={`geo-quiz__options${compactOptions ? ' geo-quiz__options--compact' : ''}`}>
            {question.options.map((option) => {
              const isPicked = picked === option
              const isAnswer = option === question.answer
              const state = !revealed
                ? ''
                : isAnswer
                  ? ' geo-quiz__option--right'
                  : isPicked
                    ? ' geo-quiz__option--wrong'
                    : ''
              return (
                <button
                  key={option}
                  type="button"
                  className={`geo-quiz__option${state}`}
                  onClick={() => choose(option)}
                  disabled={revealed}
                >
                  {option}
                </button>
              )
            })}
          </div>
          <div className={`geo-quiz__feedback${revealed ? '' : ' geo-quiz__feedback--hidden'}`}>
            <p>
              {!revealed
                ? ' '
                : timedOut
                  ? 'Время вышло'
                  : picked === question.answer
                    ? 'Да!'
                    : `Это ${question.answer}`}
            </p>
            <button
              type="button"
              className="geo-quiz__next"
              onClick={nextQuestion}
              disabled={!revealed}
            >
              {index + 1 >= questions.length ? 'Итог' : 'Дальше'}
            </button>
          </div>
        </section>
      )}

      {phase === 'done' && (
        <section className="sheet geo-quiz__card">
          <p className="geo-quiz__eyebrow">Готово</p>
          <h1 className="geo-quiz__title">
            {correctCount} из {questions.length}
          </h1>
          <p className="geo-quiz__lead">Новая игра снова выберет 50 вопросов.</p>
          <button type="button" className="geo-quiz__primary" onClick={startGame}>
            Ещё раз
          </button>
        </section>
      )}
    </GeoFrame>
  )
}

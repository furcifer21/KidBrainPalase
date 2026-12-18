import { useMemo } from 'react'
import { countries } from '../data/countries'
import outlines from '../data/outlines.json'
import { QuizRound } from '../geography/GeoQuiz'
import { QUIZ_LENGTH, createShapeQuiz } from '../geography/quiz'
import './GeographyPage.css'

const shapes = outlines as Record<string, string>

function CountryShape({ id }: { id: string }) {
  return (
    <svg className="geo-quiz__shape" viewBox="0 0 100 100" aria-hidden>
      <path d={shapes[id]} />
    </svg>
  )
}

export function ShapeQuizPage() {
  const pool = useMemo(
    () => countries.filter((country) => shapes[country.id]),
    [],
  )

  return (
    <QuizRound
      backTo="/geography"
      title="Угадай по контуру"
      lead={`${QUIZ_LENGTH} силуэтов. На ответ 30 секунд. Каждый раз новый набор.`}
      createQuestions={() => createShapeQuiz(pool)}
      compactOptions
      renderQuestion={(question) => (
        <>
          <p className="geo-quiz__eyebrow">Какая страна?</p>
          <CountryShape id={question.id} />
        </>
      )}
    />
  )
}

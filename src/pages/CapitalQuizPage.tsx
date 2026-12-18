import { countries } from '../data/countries'
import { QuizRound } from '../geography/GeoQuiz'
import { QUIZ_LENGTH, createCapitalQuiz, type QuizQuestion } from '../geography/quiz'
import './GeographyPage.css'

function CapitalPrompt({ question }: { question: QuizQuestion }) {
  return (
    <>
      <p className="geo-quiz__eyebrow">
        {question.kind === 'capital' ? 'Какая столица?' : 'Чья столица?'}
      </p>
      <h1 className="geo-quiz__subject">{question.subject}</h1>
    </>
  )
}

export function CapitalQuizPage() {
  return (
    <QuizRound
      backTo="/geography"
      title="Страны и столицы"
      lead={`${QUIZ_LENGTH} вопросов из всех стран. На ответ 30 секунд. Каждый раз новый набор.`}
      createQuestions={() => createCapitalQuiz(countries)}
      renderQuestion={(question) => <CapitalPrompt question={question} />}
    />
  )
}

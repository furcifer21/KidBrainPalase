import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { DrawingCanvas } from '../components/drawing/DrawingCanvas'
import { getDrawing } from '../data/drawings'
import { categoryLabels } from '../data/drawingTypes'
import './DrawingLessonPage.css'

type Phase = 'preview' | 'steps' | 'done'

export function DrawingLessonPage() {
  const { drawingId = '' } = useParams()
  const lesson = useMemo(() => getDrawing(drawingId), [drawingId])
  const [phase, setPhase] = useState<Phase>('preview')
  const [stepIndex, setStepIndex] = useState(0)

  if (!lesson) {
    return <Navigate to="/drawing" replace />
  }

  const total = lesson.steps.length
  const isLastStep = stepIndex >= total - 1

  function startLesson() {
    setPhase('steps')
    setStepIndex(0)
  }

  function nextStep() {
    if (isLastStep) {
      setPhase('done')
      return
    }
    setStepIndex((value) => value + 1)
  }

  function prevStep() {
    setStepIndex((value) => Math.max(0, value - 1))
  }

  function restart() {
    setPhase('preview')
    setStepIndex(0)
  }

  return (
    <div className="page drawing-lesson">
      <header className="drawing-lesson__header">
        <Link to="/drawing" className="back-link">
          Назад
        </Link>
        <div className="drawing-lesson__heading">
          <p className="drawing-lesson__level">{categoryLabels[lesson.category]}</p>
          <h1 className="drawing-lesson__title">{lesson.title}</h1>
        </div>
      </header>

      {phase === 'preview' && (
        <section className="sheet drawing-lesson__panel">
          <p className="drawing-lesson__caption">Вот что получится</p>
          <DrawingCanvas
            lesson={lesson}
            visibleSteps={total - 1}
            className="drawing-lesson__canvas"
          />
          <p className="drawing-lesson__hint">
            Приготовь листочек и карандаш. Будем рисовать по шагам.
          </p>
          <button type="button" className="drawing-lesson__primary" onClick={startLesson}>
            Начать
          </button>
        </section>
      )}

      {phase === 'steps' && (
        <section className="sheet drawing-lesson__panel">
          <div className="drawing-lesson__progress" aria-label="Прогресс">
            <span>
              Шаг {stepIndex + 1} из {total}
            </span>
            <div className="drawing-lesson__bar">
              <div
                className="drawing-lesson__bar-fill"
                style={{ width: `${((stepIndex + 1) / total) * 100}%` }}
              />
            </div>
          </div>

          <DrawingCanvas
            lesson={lesson}
            visibleSteps={stepIndex}
            highlightCurrent
            className="drawing-lesson__canvas"
          />

          <p className="drawing-lesson__step-hint">{lesson.steps[stepIndex].hint}</p>

          <div className="drawing-lesson__actions">
            <button
              type="button"
              className="drawing-lesson__secondary"
              onClick={prevStep}
              disabled={stepIndex === 0}
            >
              Назад
            </button>
            <button type="button" className="drawing-lesson__primary" onClick={nextStep}>
              {isLastStep ? 'Готово' : 'Далее'}
            </button>
          </div>
        </section>
      )}

      {phase === 'done' && (
        <section className="sheet drawing-lesson__panel drawing-lesson__panel--done">
          <p className="drawing-lesson__caption">Супер! Рисунок готов</p>
          <DrawingCanvas
            lesson={lesson}
            visibleSteps={total - 1}
            className="drawing-lesson__canvas"
          />
          <p className="drawing-lesson__hint">Можешь сравнить с листочком или нарисовать ещё раз.</p>
          <div className="drawing-lesson__actions drawing-lesson__actions--stack">
            <button type="button" className="drawing-lesson__primary" onClick={restart}>
              Ещё раз
            </button>
            <Link to="/drawing" className="drawing-lesson__secondary drawing-lesson__link-btn">
              Другой рисунок
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}

import { Link } from 'react-router-dom'
import { DrawingCanvas } from '../components/drawing/DrawingCanvas'
import { drawingsByCategory } from '../data/drawings'
import { categoryLabels } from '../data/drawingTypes'
import { Elephant } from '../scene/Elephant'
import './DrawingPage.css'

export function DrawingPage() {
  const groups = drawingsByCategory()

  return (
    <div className="page drawing-page">
      <header className="drawing-page__header">
        <Link to="/" className="back-link">
          Назад
        </Link>
        <div className="drawing-page__hero">
          <div>
            <h1 className="drawing-page__title">Рисование</h1>
            <p className="drawing-page__lead">
              Как в уроке: смотри шаг и повторяй на листочке
            </p>
          </div>
          <Elephant className="drawing-page__elephant" />
        </div>
      </header>

      <div className="drawing-page__groups">
        {groups.map(({ category, items }) => (
          <section key={category} className="drawing-page__group">
            <h2 className="drawing-page__level">{categoryLabels[category]}</h2>
            <ul className="drawing-page__list">
              {items.map((lesson) => (
                <li key={lesson.id}>
                  <Link to={`/drawing/${lesson.id}`} className="drawing-page__item">
                    <DrawingCanvas
                      lesson={lesson}
                      visibleSteps={lesson.steps.length - 1}
                      className="drawing-page__thumb"
                    />
                    <span className="drawing-page__item-meta">
                      <span className="drawing-page__item-title">{lesson.title}</span>
                      <span className="drawing-page__item-steps">
                        {lesson.steps.length} шагов
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

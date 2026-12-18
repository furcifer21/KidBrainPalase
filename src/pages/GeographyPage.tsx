import { Link } from 'react-router-dom'
import { GeoFrame } from '../geography/GeoQuiz'
import './GeographyPage.css'

export function GeographyPage() {
  return (
    <GeoFrame backTo="/" hero>
      <section className="sheet geo-quiz__card geo-menu">
        <p className="geo-quiz__eyebrow">География</p>
        <h1 className="geo-quiz__title">Выбери игру</h1>
        <Link to="/geography/capitals" className="geo-menu__item">
          <span className="geo-menu__name">Страны и столицы</span>
          <span className="geo-menu__hint">50 вопросов, 30 секунд</span>
        </Link>
        <Link to="/geography/shapes" className="geo-menu__item">
          <span className="geo-menu__name">Угадай по контуру</span>
          <span className="geo-menu__hint">50 силуэтов, 30 секунд</span>
        </Link>
      </section>
    </GeoFrame>
  )
}

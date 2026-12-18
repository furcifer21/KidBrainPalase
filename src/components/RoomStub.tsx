import { Link } from 'react-router-dom'
import type { Room } from '../data/rooms'
import './RoomStub.css'

type RoomStubProps = {
  room: Room
}

export function RoomStub({ room }: RoomStubProps) {
  return (
    <div className="page room-stub">
      <header className="room-stub__header">
        <Link to="/" className="back-link">
          Назад
        </Link>
      </header>

      <section
        className="sheet room-stub__card"
        style={{ ['--room-accent' as string]: room.accentVar, ['--sheet-accent' as string]: room.accentVar }}
      >
        <p className="room-stub__eyebrow">Комната готовится</p>
        <h1 className="room-stub__title">{room.title}</h1>
        <p className="room-stub__subtitle">{room.subtitle}</p>
        <div className="room-stub__badge">Скоро</div>
        <p className="room-stub__hint">{room.hint}</p>
      </section>
    </div>
  )
}

import { RoomDoor } from '../components/RoomDoor'
import { rooms } from '../data/rooms'
import './HomePage.css'

export function HomePage() {
  return (
    <div className="page home">
      <header className="home__hero">
        <h1 className="home__brand">BrainPalace</h1>
        <p className="home__tagline">Дворец знаний для любознательных исследователей</p>
      </header>

      <nav className="home__rooms" aria-label="Комнаты дворца">
        {rooms.map((room, index) => (
          <RoomDoor key={room.id} room={room} index={index} />
        ))}
      </nav>
    </div>
  )
}

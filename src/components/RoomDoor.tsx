import { Link } from 'react-router-dom'
import type { Room } from '../data/rooms'
import { RoomIcon } from './RoomIcons'
import './RoomDoor.css'

type RoomDoorProps = {
  room: Room
  index: number
}

export function RoomDoor({ room, index }: RoomDoorProps) {
  return (
    <Link
      to={room.path}
      className="room-door"
      style={{
        ['--door-accent' as string]: room.accentVar,
        animationDelay: `${0.12 + index * 0.08}s`,
      }}
    >
      <span className="room-door__icon" aria-hidden>
        <RoomIcon id={room.id} className="room-door__svg" />
      </span>
      <span className="room-door__text">
        <span className="room-door__title">{room.title}</span>
        <span className="room-door__subtitle">{room.subtitle}</span>
      </span>
      <span className="room-door__arrow" aria-hidden>
        →
      </span>
    </Link>
  )
}

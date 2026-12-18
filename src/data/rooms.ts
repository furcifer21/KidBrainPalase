export type RoomId = 'geography' | 'drawing' | 'languages'

export type Room = {
  id: RoomId
  path: string
  title: string
  subtitle: string
  hint: string
  accentVar: string
}

export const rooms: Room[] = [
  {
    id: 'geography',
    path: '/geography',
    title: 'География',
    subtitle: 'Страны, столицы и чудеса планеты',
    hint: 'Викторины скоро появятся здесь',
    accentVar: 'var(--door-geo)',
  },
  {
    id: 'drawing',
    path: '/drawing',
    title: 'Рисование',
    subtitle: 'Учитель рисует шаг за шагом',
    hint: 'Выбери рисунок и повторяй шаг за шагом',
    accentVar: 'var(--door-draw)',
  },
  {
    id: 'languages',
    path: '/languages',
    title: 'Языки',
    subtitle: 'Английский и румынский в играх',
    hint: 'Пары, картинки и звук — на подходе',
    accentVar: 'var(--door-lang)',
  },
]

export function getRoom(id: RoomId): Room {
  const room = rooms.find((item) => item.id === id)
  if (!room) {
    throw new Error(`Unknown room: ${id}`)
  }
  return room
}

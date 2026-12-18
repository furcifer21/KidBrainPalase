import { RoomStub } from '../components/RoomStub'
import { getRoom } from '../data/rooms'

export function LanguagesPage() {
  return <RoomStub room={getRoom('languages')} />
}

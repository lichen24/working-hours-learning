import { ReservableType } from "./enums"

export interface Reservable {
  id: string
  name: string
  location: string
  type: ReservableType
  isEnabled: boolean
  createdAt: Date
  updatedAt: Date
}

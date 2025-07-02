import { ReservableType } from "./enums"
import { Reservable } from "./responses"

export interface CreateReservable {
  name: string
  location: string
  type: ReservableType
  isEnabled: boolean
}

export interface UpdateReservable {
  isEnabled: boolean
}

export interface Booking {
  id: string
  date: Date
  startTime: number
  endTime: number
  reservableId: string
  userId: string
  user: {
    id: string
    firstName: string
    lastName: string
    email: string
  }
  reservable: Reservable
}

export interface CreateBooking {
  date: Date
  startTime: number
  endTime: number
}

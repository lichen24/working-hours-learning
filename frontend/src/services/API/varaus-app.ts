import { ReservableType } from "@/types/varaus-app/enums"
import {
  Booking,
  CreateBooking,
  CreateReservable,
  UpdateReservable,
} from "@/types/varaus-app/requests"
import { Reservable } from "@/types/varaus-app/responses"
import { API } from "../config"

const getAllBookings = async () => {
  try {
    const response = await API.get<Booking[]>(`api/v1/varausapp/booking/all`)
    return response.data
  } catch (error) {
    console.error("Failed to get bookings")
  }
}

const getAllBookingsByReservableId = async (reservableId: string) => {
  try {
    const response = await API.get<Booking[]>(
      `api/v1/varausapp/booking/by-reservable/${reservableId}`
    )
    return response.data
  } catch (error) {
    console.error("Failed to get bookings for reservable")
  }
}

const getAllReservable = async (type?: ReservableType) => {
  try {
    const response = await API.get<Reservable[]>(
      `api/v1/varausapp/reservable/all?type=${type}`
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch reservables")
  }
}

const getBookingsByUserId = async (userId: string) => {
  try {
    const response = await API.get<Booking[]>(
      `api/v1/varausapp/booking/by-user/${userId}`
    )

    return response.data
  } catch (error) {
    console.error("Failed to get bookings for user")
  }
}

const createReservable = async (create: CreateReservable) => {
  try {
    const response = await API.post(`api/v1/varausapp/reservable`, create)
    return response.data
  } catch (error) {
    console.error("Failed to create reservable")
  }
}

const createReservation = async (reservableId: string, data: CreateBooking) => {
  try {
    const response = await API.post(
      `api/v1/varausapp/booking/${reservableId}`,
      data
    )
    return response.data
  } catch (error) {
    console.error("Failed to create reservation")
  }
}

const updateReservable = async (
  reservableId: string,
  data: UpdateReservable
) => {
  try {
    const response = await API.put(
      `api/v1/varausapp/reservable/${reservableId}`,
      data
    )
    return response.data
  } catch (error) {
    console.error("Failed to fetch reservables")
  }
}

const removeReservable = async (reservableId: string) => {
  try {
    const response = await API.delete(
      `api/v1/varausapp/reservable/${reservableId}`
    )
    return response.data
  } catch (error) {
    console.error("Failed to remove reservable")
  }
}

const removeReservation = async (bookingId: string) => {
  try {
    const response = await API.delete(`api/v1/varausapp/booking/${bookingId}`)
    return response.data
  } catch (error) {
    console.error("Failed to remove reservation")
  }
}

export const varausAppService = {
  getAllBookings,
  getAllBookingsByReservableId,
  getAllReservable,
  getBookingsByUserId,
  createReservable,
  createReservation,
  updateReservable,
  removeReservable,
  removeReservation,
}

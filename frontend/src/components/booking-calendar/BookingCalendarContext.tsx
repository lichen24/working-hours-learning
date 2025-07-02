import { createContext, useCallback, useEffect, useState } from "react"

import { varausAppService } from "@/services/API/varaus-app"
import { Booking, CreateBooking } from "@/types/varaus-app/requests"
import { dateUtils } from "@/utils/date"

const TIME_SLOTS = [
  { start: 7, end: 8 },
  { start: 8, end: 9 },
  { start: 9, end: 10 },
  { start: 10, end: 11 },
  { start: 11, end: 12 },
  { start: 12, end: 13 },
  { start: 13, end: 14 },
  { start: 14, end: 15 },
  { start: 15, end: 16 },
  { start: 16, end: 17 },
  { start: 17, end: 18 },
  { start: 18, end: 19 },
]

/**
 * reservations: array of objects including date (string), startDate (string)
 * and endDate (string).
 */

interface BookingCalendarContext {
  timeSlots: { start: number; end: number }[]
  bookings: Booking[]
  setBookings: (bookings: Booking[]) => void
  bookingsLoading: boolean

  /** The length of shownDates is 1 or 5, depending on the viewport width. */
  shownDates: Date[]
  setShownDates: (dates: Date[]) => void

  selectedDate: Date | null
  setSelectedDate: (date: Date | null) => void
  selectedDateStartTimeSlotIndex: number | null
  setSelectedDateStartTimeSlotIndex: (index: number | null) => void
  selectedDateEndTimeSlotIndex: number | null
  setSelectedDateEndTimeSlotIndex: (index: number | null) => void

  getBookingsByDate: (date: Date) => Booking[]
  createBooking: (data: CreateBooking) => Promise<void>
  deleteBooking: (bookingId: string) => Promise<void>
}

export const BookingCalendarContext = createContext<BookingCalendarContext>({
  timeSlots: TIME_SLOTS,
  bookings: [] as Booking[],
  setBookings: () => {},
  bookingsLoading: false,

  /** The length of shownDates is 1 or 5, depending on the viewport width. */
  shownDates: dateUtils.getCurrentOrNextWorkingWeek(),
  setShownDates: () => [],

  selectedDate: null,
  setSelectedDate: () => [],
  selectedDateStartTimeSlotIndex: null,
  setSelectedDateStartTimeSlotIndex: () => {},
  selectedDateEndTimeSlotIndex: null,

  setSelectedDateEndTimeSlotIndex: () => {},

  getBookingsByDate: () => [],
  createBooking: async () => {},
  deleteBooking: async () => {},
})

interface Props {
  reservableId: string | undefined
  reservableType: string
  children?: React.ReactNode
}

export const BookingCalendarContextProvider = (props: Props) => {
  const { reservableId, reservableType, children } = props

  const [bookings, setBookings] = useState<Booking[]>([])
  const [bookingsLoading, setBookingsLoading] = useState(false)
  const [shownDates, setShownDates] = useState(
    dateUtils.getCurrentOrNextWorkingWeek
  )
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedDateStartTimeSlotIndex, setSelectedDateStartTimeSlotIndex] =
    useState<number | null>(null)
  const [selectedDateEndTimeSlotIndex, setSelectedDateEndTimeSlotIndex] =
    useState<number | null>(null)

  const fetchReservations = useCallback(async () => {
    if (!reservableId) return
    setBookingsLoading(true)

    const response =
      await varausAppService.getAllBookingsByReservableId(reservableId)
    setBookings(response!)
    setBookingsLoading(false)
  }, [reservableType, reservableId])

  useEffect(() => {
    if (reservableId) {
      fetchReservations()
    } else {
      setBookings([])
    }
  }, [reservableId, fetchReservations])

  const getBookingsByDate = (date: Date) => {
    const dateCopy = new Date(date.getTime())
    dateCopy.setHours(0, 0, 0, 0)
    return bookings.filter((reservation) => {
      const reservationDate = new Date(reservation.date)
      reservationDate.setHours(0, 0, 0, 0)
      return reservationDate.getTime() === dateCopy.getTime()
    })
  }

  const createBooking = async ({ date, startTime, endTime }: CreateBooking) => {
    const response = await varausAppService.createReservation(reservableId!, {
      date: date,
      startTime,
      endTime,
    })

    setBookings(bookings.concat(response))
  }

  const deleteBooking = async (bookingId: string) => {
    await varausAppService.removeReservation(bookingId)
    const filtered = bookings.filter((booking) => booking.id !== bookingId)
    setBookings(filtered)
  }

  return (
    <BookingCalendarContext.Provider
      value={{
        timeSlots: TIME_SLOTS,
        bookings,
        setBookings,
        bookingsLoading,
        shownDates,
        setShownDates,
        selectedDate,
        setSelectedDate,
        selectedDateStartTimeSlotIndex,
        setSelectedDateStartTimeSlotIndex,
        selectedDateEndTimeSlotIndex,
        setSelectedDateEndTimeSlotIndex,
        getBookingsByDate,
        createBooking,
        deleteBooking,
      }}
    >
      {children}
    </BookingCalendarContext.Provider>
  )
}

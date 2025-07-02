import { z } from "zod"

const getBookingByIdValidator = z.object({
  params: z.object({
    bookingId: z.string(),
  }),
})

const getBookingsByReservableIdValidator = z.object({
  params: z.object({
    reservableId: z.string(),
  }),
})

const getBookingsByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})

const createBookingValidator = z.object({
  body: z.object({
    date: z.string().datetime(),
    startTime: z.number().min(0).max(23),
    endTime: z.number().min(0).max(23),
  }),
  params: z.object({
    reservableId: z.string(),
  }),
})

const deleteBookingValidator = z.object({
  params: z.object({
    bookingId: z.string(),
  }),
})

export const bookingValidator = {
  createBookingValidator,
  deleteBookingValidator,
  getBookingsByReservableIdValidator,
  getBookingByIdValidator,
  getBookingsByUserIdValidator,
}

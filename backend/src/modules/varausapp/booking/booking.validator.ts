import { z } from "zod"

const createBookingValidator = z.object({
  body: z.object({
    date: z.string().datetime(),
    startTime: z.number().min(0).max(23),
    endTime: z.number().min(0).max(23),
  }),
  params: z.object({
    reservableId: z.string().uuid(),
  }),
})

const deleteBookingValidator = z.object({
  query: z.object({
    userId: z.string().uuid().optional(),
  }),
  params: z.object({
    bookingId: z.string().uuid(),
  }),
})

const getBookingByIdValidator = z.object({
  params: z.object({
    reservableId: z.string().uuid(),
  }),
})

const getBookingsByReservableIdValidator = z.object({
  params: z.object({
    reservableId: z.string().uuid(),
  }),
})

const getBookingsByUserIdValidator = z.object({
  params: z.object({
    userId: z.string().uuid(),
  }),
})

export const bookingValidator = {
  createBookingValidator,
  deleteBookingValidator,

  getBookingByIdValidator,
  getBookingsByReservableIdValidator,
  getBookingsByUserIdValidator,
}

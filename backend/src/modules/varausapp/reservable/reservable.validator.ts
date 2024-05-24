import { ReservableType } from "@prisma/client"
import { z } from "zod"

const getAllReservableValidator = z.object({
  query: z.object({
    reservationType: z
      .enum([
        ReservableType.Computer,
        ReservableType.MeetingSpace,
        ReservableType.Item,
      ])
      .optional(),
  }),
})

const getReservableValidator = z.object({
  params: z.object({
    reservableId: z.string().uuid(),
  }),
})

const createReservableValidator = z.object({
  body: z.object({
    location: z.string(),
    type: z.enum([
      ReservableType.Computer,
      ReservableType.MeetingSpace,
      ReservableType.Item,
    ]),
    isEnabled: z.boolean().optional(),
  }),
})

const updateReservableValidator = z.object({
  params: z.object({
    reservableId: z.string().uuid(),
  }),
})

export const reservableValidator = {
  getAllReservableValidator,
  getReservableValidator,
  createReservableValidator,
  updateReservableValidator,
}

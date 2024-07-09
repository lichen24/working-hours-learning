import { ReservableType } from "@prisma/client"
import { z } from "zod"

const createReservableValidator = z.object({
  body: z.object({
    name: z.string().min(1).max(20),
    location: z.string().min(1).max(30),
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
  body: z.object({
    name: z.string().min(1).max(20).optional(),
    location: z.string().min(1).max(30).optional(),
    type: z
      .enum([
        ReservableType.Computer,
        ReservableType.MeetingSpace,
        ReservableType.Item,
      ])
      .optional(),
    isEnabled: z.boolean().optional(),
  }),
})

const getAllReservableValidator = z.object({
  query: z.object({
    type: z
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

export const reservableValidator = {
  createReservableValidator,
  updateReservableValidator,
  getAllReservableValidator,
  getReservableValidator,
}

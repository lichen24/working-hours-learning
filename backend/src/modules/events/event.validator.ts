import { EventType } from "@prisma/client"
import { z } from "zod"

const createEventValidator = z.object({
  body: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum([
      EventType.BREAD_AND_GAMES,
      EventType.GUEST_LECTURE,
      EventType.TECH_CLUB,
      EventType.WORKSHOP,
    ]),

    location: z.string(),
    startDate: z.string().datetime(),
    endDate: z.string().datetime().optional(),
  }),
})

const updateEventValidator = z.object({
  body: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    type: z
      .enum([
        EventType.BREAD_AND_GAMES,
        EventType.GUEST_LECTURE,
        EventType.TECH_CLUB,
        EventType.WORKSHOP,
      ])
      .optional(),

    location: z.string().optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
  }),
  params: z.object({
    eventId: z.string(),
  }),
})

const deleteEventValidator = z.object({
  params: z.object({
    eventId: z.string(),
  }),
})

export const eventValidator = {
  createEventValidator,
  updateEventValidator,
  deleteEventValidator,
}

import { EventType } from "@prisma/client"
import { z } from "zod"

const createEventValidation = z.object({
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

export const eventValidator = {
  createEventValidation,
}

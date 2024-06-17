import { EventType } from "@prisma/client"
import { z } from "zod"

const createEvent = z.object({
  title: z.string(),
  description: z.string(),
  type: z.enum([
    EventType.BREAD_AND_GAMES,
    EventType.GUEST_LECTURE,
    EventType.TECH_CLUB,
  ]),

  location: z.string(),
  startDate: z.string(),
  endDate: z.string().optional(),
})

export const eventValidator = {
  createEvent,
}

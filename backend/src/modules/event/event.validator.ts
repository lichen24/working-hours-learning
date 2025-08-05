import { z } from "zod"
import { filterEventSchema } from "../..//types/request-filter"

const getPaginatedEventsValidator = z.object({
  query: z.object({
    ...filterEventSchema,
  }),
})

const createEventValidator = z.object({
  body: z.object({
    title: z.string(),
    description: z.string(),
    eventTypeId: z.string(),
    location: z.string(),
    startDate: z.string().datetime(),
    endDate: z.string().datetime().optional(),
  }),
})

const createEventTypeValidator = z.object({
  body: z.object({
    name: z.string(),
    image: z.string().optional(),
  }),
})

const updateEventValidator = z.object({
  body: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    eventTypeId: z.string().optional(),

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
  getPaginatedEventsValidator,
  createEventValidator,
  createEventTypeValidator,
  updateEventValidator,
  deleteEventValidator,
}

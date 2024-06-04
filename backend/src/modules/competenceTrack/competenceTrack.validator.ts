import { z } from "zod"

export const createCompetenceTrack = z.object({
  body: z.object({
    name: z.string(),
  }),
})

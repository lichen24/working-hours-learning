import { z } from "zod"

const createCompetenceTrack = z.object({
  body: z.object({
    name: z.string().min(1),
  }),
})

export const competenceTrackValidator = {
  createCompetenceTrack,
}

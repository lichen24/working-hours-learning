import { z } from "zod"

const createCompetenceTrack = z.object({
  body: z.object({
    name: z.string(),
  }),
})

export const competenceTrackValidator = {
  createCompetenceTrack,
}

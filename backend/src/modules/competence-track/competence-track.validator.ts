import { z } from "zod"

const getCompetenceTrackValidator = z.object({
  params: z.object({
    competenceTrackId: z.string(),
  }),
})

const createCompetenceTrackValidator = z.object({
  body: z.object({
    fullName: z.string().min(1),
    shortName: z.string().min(1).max(2),
  }),
})

const updateCompetenceTrackValidator = z.object({
  body: z.object({
    fullName: z.string().min(1),
    shortName: z.string().min(1).max(2),
  }),
  params: z.object({
    competenceTrackId: z.string(),
  }),
})

export const competenceTrackValidator = {
  createCompetenceTrackValidator,
  updateCompetenceTrackValidator,
  getCompetenceTrackValidator,
}

import { z } from "zod"

const getCompetenceTrackValidator = z.object({
  params: z.object({
    competenceTrackId: z.string(),
  }),
})

const createCompetenceTrackValidator = z.object({
  body: z.object({
    name: z.string().min(1),
  }),
})

const updateCompetenceTrackValidator = z.object({
  body: z.object({
    name: z.string().min(1),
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

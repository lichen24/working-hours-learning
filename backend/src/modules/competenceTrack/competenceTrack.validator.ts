import { z } from "zod"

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
    id: z.string(),
  }),
})

const getCompetenceTrackValidator = z.object({
  params: z.object({
    id: z.string(),
  }),
})

export const competenceTrackValidator = {
  createCompetenceTrackValidator,
  updateCompetenceTrackValidator,
  getCompetenceTrackValidator,
}

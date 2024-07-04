import { z } from "zod"

const createCompetenceTrackValidation = z.object({
  body: z.object({
    name: z.string().min(1),
  }),
})

const updateCompetenceTrackValidation = z.object({
  body: z.object({
    name: z.string().min(1),
  }),
  params: z.object({
    id: z.string(),
  }),
})

const getCompetenceTrackValidation = z.object({
  params: z.object({
    id: z.string(),
  }),
})

export const competenceTrackValidator = {
  createCompetenceTrackValidation,
  updateCompetenceTrackValidation,
  getCompetenceTrackValidation,
}

import { z } from "zod"

const createCompetenceTrack = z.object({
  body: z.object({
    name: z.string().min(1),
  }),
})

const updateCompetenceTrack = z.object({
  body: z.object({
    name: z.string().min(1)
  }),
  params: z.object({
    id: z.string()
  })
})

const getCompetenceTrack = z.object({
  params: z.object({
    id: z.string()
  })
})

export const competenceTrackValidator = {
  createCompetenceTrack,
  updateCompetenceTrack,
  getCompetenceTrack,
}

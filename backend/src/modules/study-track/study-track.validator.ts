import { z } from "zod"

const getStudyTrackByIdValidator = z.object({
  params: z.object({
    studyTrackId: z.string(),
  }),
})

const createStudyTrackValidator = z.object({
  body: z.object({
    fullName: z.string(),
    shortName: z.string().min(1),
  }),
})

const updateStudyTrackValidator = z.object({
  body: z.object({
    fullName: z.string(),
    shortName: z.string().min(1),
  }),
  params: z.object({
    studyTrackId: z.string(),
  }),
})

export const studyTrackValidator = {
  getStudyTrackByIdValidator,
  createStudyTrackValidator,
  updateStudyTrackValidator,
}

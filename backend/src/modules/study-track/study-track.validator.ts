import { z } from 'zod'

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

export const studyTrackValidator = {
  getStudyTrackByIdValidator,
  createStudyTrackValidator,
}

import { z } from "zod"

const createPeerAssessmentValidation = z.object({
  body: z.object({
    assesserId: z.string(),
    assessedId: z.string(),
    courseId: z.string(),
    projectId: z.string(),
    positiveText: z.string(),
    negativeText: z.string(),
    freeWord: z.string().nullish(),
    activeGrade: z.number(),
    attendanceGrade: z.number(),
    performanceGrade: z.number(),
    technicalGrade: z.number(),
    softSkillsGrade: z.number(),
    describeGrade: z.number(),
    workAgainGrade: z.number(),
  }),
})

const getByIdsValidation = z.object({
  params: z.object({
    id: z.string(),
  }),
})

export const peerAssessmentValidator = {
  createPeerAssessmentValidation,
  getByIdsValidation,
}

import { z } from "zod"

const createPeerAssessmentValidation = z.object({
  body: z.object({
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
  params: z.object({
    projectId: z.string(),
    assessedId: z.string(),
  }),
})

const getPeerAssessmentValidation = z.object({
  params: z.object({
    id: z.string(),
  }),
})

export const peerAssessmentValidator = {
  createPeerAssessmentValidation,
  getPeerAssessmentValidation,
}

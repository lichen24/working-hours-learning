import { z } from 'zod'

const getPeerAssessmentByIdValidator = z.object({
  params: z.object({
    assessmentId: z.string(),
  }),
})

const getPeerAssessmentByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})

const getPeerAssessmentByCourseIdValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})

const createPeerAssessmentValidator = z.object({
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

export const peerAssessmentValidator = {
  createPeerAssessmentValidator,
  getPeerAssessmentByIdValidator,
  getPeerAssessmentByUserIdValidator,
  getPeerAssessmentByCourseIdValidator,
}

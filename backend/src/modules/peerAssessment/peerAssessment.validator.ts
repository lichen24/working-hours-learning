import { z } from "zod"

const createPeerAssessment = z.object({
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

export const peerAssessmentValidator = {
  createPeerAssessment,
}

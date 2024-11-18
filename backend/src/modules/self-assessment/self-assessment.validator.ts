import { z } from 'zod'

const getSelfAssessmentValidator = z.object({
  params: z.object({
    selfAssessmentId: z.string(),
  }),
})

const getSelfAssessmentByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})

const getSelfAssessmentByCourseIdValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})

const getSelfAssessmentByProjectIdValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})

const createSelfAssessmentValidator = z.object({
  body: z.object({
    aboutText: z.string(),
    mainTaskText: z.string(),
    outcomeText: z.string(),
    goalsText: z.string(),
    goalOneGrade: z.number(),
    elaborateOneText: z.string(),
    goalTwoGrade: z.number(),
    elaborateTwoText: z.string(),
    goalThreeGrade: z.number(),
    elaborateThreeText: z.string(),
    activityGrade: z.number(),
    timeGrade: z.number(),
    presenceGrade: z.number(),
    overallGrade: z.number(),
    overallText: z.string(),
    freeWord: z.string().nullish(),
  }),
  params: z.object({
    projectId: z.string(),
  }),
})

export const selfAssessmentValidator = {
  createSelfAssessmentValidator,
  getSelfAssessmentValidator,
  getSelfAssessmentByUserIdValidator,
  getSelfAssessmentByCourseIdValidator,
  getSelfAssessmentByProjectIdValidator,
}

import { z } from "zod"

const createSelfAssessment = z.object({
  body: z.object({
    userId: z.string(),
    courseId: z.string(),
    projectId: z.string(),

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
})

export const selfAssessmentValidator = {
  createSelfAssessment,
}

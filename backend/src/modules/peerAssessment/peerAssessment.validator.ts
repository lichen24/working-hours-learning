import { z } from "zod";

export const createPeerAssessment = z.object({
  body: z.object({
    id: z.string(),
    assesserId: z.string(),
    assessedId: z.string(),
    courseId: z.string(),
    projectId: z.string(),
    positiveText: z.string(),
    negativeText: z.string(),
    freeWord: z.string(),
    activeGrade: z.number(),
    attendanceGrade: z.number(),
    performanceGrade: z.number(),
    technicalGrade: z.number(),
    softSkillsGrade: z.number(),
    describeGrade: z.number(),
    workAgainGrade: z.number(),
  }),
});

import { z } from "zod";

// Two test user IDs, testUser and testUser2
// testC and testP course and project IDs

const id = z.coerce.string();
const assesserId = z.coerce.string();
const assessedId = z.coerce.string();
const courseId = z.coerce.string();
const projectId = z.coerce.string();
const activeGrade = z.coerce.number();
const attendanceGrade = z.coerce.number();
const performanceGrade = z.coerce.number();
const technicalGrade = z.coerce.number();
const softSkillsGrade = z.coerce.number();
const describeGrade = z.coerce.number();
const positiveText = z.coerce.string();
const negativeText = z.coerce.string();
const workAgainGrade = z.coerce.number();
const freeWord = z.coerce.string();

export const createPeerAssessment = z.object({
  id,
  assesserId,
  assessedId,
  courseId,
  projectId,
  positiveText,
  negativeText,
  freeWord,
});
